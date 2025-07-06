import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Owner from "../models/owner.model.js";
import generateTokenAndSetCookie from "../lib/utils/generateTokenAndSetCookie.js";
import { createCustomError } from "../helper/custom.error.class.js";

export const getMe = async (req, res) => {
	try {
		const owner = await Owner.findById(req.user._id).select("-password");
		const user = await User.findById(req.user._id).select("-password");

		if (user) return res.status(200).json(user);
		if (owner) return res.status(200).json(owner);

		return res.status(404).json({
			success: false,
			message: "User not found",
		});
	} catch (error) {
		const statusCode = error.statusCode || 500;
		const message = error.message || "get me error";

		res.status(statusCode).json({
			success: false,
			message: "An error occurred while processing your request.",
			error: message,
		});
	}
};

export const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		if (!email || !password) {
			return res.status(400).json({
				success: false,
				message: "Both email and password are required",
			});
		}

		const user = await User.findOne({ email });
		const owner = await Owner.findOne({ email });

		if (!user && !owner) {
			return res.status(404).json({
				success: false,
				message: "User not found. Please create an account",
			});
		}

		if (user && owner) {
			return res.status(400).json({
				success: false,
				message: "Email conflict: exists as both user and owner",
			});
		}

		const account = user || owner;
		const isUser = !!user;

		const isPasswordCorrect = await bcrypt.compare(
			password,
			account.password || ""
		);

		if (!isPasswordCorrect) {
			return res.status(400).json({
				success: false,
				message: "Password is not correct",
			});
		}

		generateTokenAndSetCookie(account._id, res);

		if (isUser) {
			return res.status(200).json({
				_id: user._id,
				user_name: user.user_name,
				email: user.email,
				role: user.role,
			});
		} else {
			return res.status(200).json({
				_id: owner._id,
				first_name: owner.first_name,
				last_name: owner.last_name,
				email: owner.email,
				role: owner.role,
			});
		}
	} catch (error) {
		const statusCode = error.statusCode || 500;
		const message = error.message || "Login error";

		res.status(statusCode).json({
			success: false,
			message: "An error occurred while processing your request.",
			error: message,
		});
	}
};

export const logout = async (req, res) => {
	try {
		res.cookie("accessToken", "", { maxAge: 0 });
		res.status(200).json({ success: true, message: "Logged out successfully" });
	} catch (error) {
		console.error("Logout error:", error);
		return res
			.status(500)
			.json({ success: false, message: "Internal Server Error" });
	}
};
