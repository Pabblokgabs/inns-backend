import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import Owner from "../models/owner.model.js";
import { generateTokenAndSetCookie } from "../lib/utils/generateTokenAndSetCookie.js";
import asyncWrapper from "../middleware/asyn.wrapper.js";
import { createCustomError } from "../helper/custom.error.class.js";

export const getMe = asyncWrapper(async (req, res, next) => {
	const owner = await Owner.findById(req.user._id).select("-password");
	const user = await User.findById(req.user._id).select("-password");

	if (!owner && !user)
		return next(createCustomError(false, "User not fount", 404));

	if (!owner && user) res.status(200).json(user);

	if (owner && !user) res.status(200).json(owner);
});

export const login = asyncWrapper(async (req, res, next) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return next(createCustomError(false, "Email and password are required", 400));
	}

	const user = await User.findOne({ email });
	const owner = await Owner.findOne({ email });

	if (!user && !owner) {
		return next(
			createCustomError(false, "User not found. Please create an account", 400)
		);
	}

	if (user && owner) {
		return next(
			createCustomError(false, "Email conflict: exists as both user and owner", 400)
		);
	}

	const account = user || owner;
	const isUser = !!user;

	const isPasswordCorrect = await bcrypt.compare(password, account.password || "");

	if (!isPasswordCorrect) {
		return next(createCustomError(false, "Password is not correct", 400));
	}

	generateTokenAndSetCookie(account._id, res);

	if (isUser) {
		return res.status(200).json({
			_id: user._id,
			user_name: user.user_name,
			email: user.email,
			following: user.following,
			profileImage: user.profileImage,
			age: user.age,
			city: user.city,
			gender: user.gender,
			country: user.country,
			role: user.role,
			phone_number: user.phone_number,
		});
	} else {
		return res.status(200).json({
			_id: owner._id,
			first_name: owner.first_name,
			last_name: owner.last_name,
			email: owner.email,
			profileImage: owner.profileImage,
			role: owner.role,
			phone_number: owner.phone_number,
		});
	}
});


export const logout = asyncWrapper(async (req, res, next) => {
	res.cookie("accessToken", "", { maxAge: 0 });
	res.status(200).json({ success: true, message: "Logged out successfully" });
});
