import uploadToCloudinary from "../helper/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateTokenAndSetCookie from "../lib/utils/generateTokenAndSetCookie.js";
import generateOTP from "../lib/utils/generateAndSendCode.js";
import Owner from "../models/owner.model.js";

export const sendingEmailOTP = async (req, res) => {
	try {
		const { email } = req.body;

		if (!email)
			return res
				.status(400)
				.json({ success: false, message: "Email address required!" });

		const existingEmail = await User.findOne({ email });
		const isEmailOwner = await Owner.findOne({ email });

		if (existingEmail || isEmailOwner) {
			return res.status(400).json({
				success: false,
				message: "Email already exists.",
			});
		}

		await generateOTP(email, res);
	} catch (error) {
		const statusCode = error.statusCode || 500;
		const message = error.message || "Internal Server Error";

		res.status(statusCode).json({
			success: false,
			message: "An error occurred while processing your request.",
			error: message,
		});
	}
};

export const verifyOTP = async (req, res) => {
	try {
		const { token, code, email } = req.body;

		const verifiedUser = jwt.verify(token, process.env.EMAIL_ACTIVATION_SECRET);

		if (verifiedUser.email !== email) {
			return res.status(400).json({
				success: false,
				message: "Invalid token: email mismatch",
			});
		}

		if (verifiedUser.code !== code) {
			return res.status(400).json({
				success: false,
				message: "Code is not correct or expired",
			});
		}

		return res.status(200).json({
			success: true,
			message: "Code verified successfully",
		});
	} catch (error) {
		const statusCode = error.statusCode || 500;
		const message = error.message || "Internal Server Error";

		if (message === "invalid signature")
			return res.status(statusCode).json({
				success: false,
				message: "Unsuccessful. Token manipulated.",
			});

		res.status(statusCode).json({
			success: false,
			message: "An error occurred while processing your request.",
			error: message,
		});
	}
};

export const registration = async (req, res) => {
	try {
		const {
			email,
			user_name,
			password,
			date_of_birth,
			city,
			gender,
			preferences,
		} = req.body;

		if (!email || !user_name || !password || !date_of_birth || !gender) {
			return res
				.status(400)
				.json({ success: false, message: "Missing required fields" });
		}

		const isUser_Owner = await Owner.findOne({ email });

		if (isUser_Owner)
			return res
				.status(400)
				.json({ success: false, message: "Email already registered as owner" });

		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res
				.status(400)
				.json({ success: false, message: "Email already registered" });
		}

		let profileImage = "";
		if (req.file) {
			profileImage = await uploadToCloudinary(
				req.file.buffer,
				req.file.mimetype,
				"users"
			);
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);
		const newUser = new User({
			email,
			user_name,
			password: hashedPassword,
			date_of_birth,
			city,
			gender,
			profileImage,
			preferences,
		});

		if (newUser) {
			await newUser.save();
			generateTokenAndSetCookie(newUser._id, res);
			res.status(201).json({ success: true, data: newUser });
		} else {
			res.status(400).json({
				success: false,
				message: "Invalid user data",
			});
		}
	} catch (error) {
		const statusCode = error.statusCode || 500;
		const message = error.message || "Internal Server Error";

		res.status(statusCode).json({
			success: false,
			message: "An error occurred while processing your request.",
			error: message,
		});
	}
};
