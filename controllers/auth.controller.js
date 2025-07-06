import uploadToCloudinary from "../helper/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateTokenAndSetCookie } from "../lib/utils/generateTokenAndSetCookie.js";
import { generateOTP } from "../lib/utils/generateAndSendCode.js";
import asyncWrapper from "../middleware/asyn.wrapper.js";

export const sendingEmailOTP = asyncWrapper(async (req, res) => {
	const { email } = req.body;

	const existingEmail = await User.findOne({ email });

	if (existingEmail) {
		return res.status(400).json({
			success: false,
			message: "User already exists. Please log into your account.",
		});
	}

	await generateOTP(email, res);
});

export const verifyOTP = async (req, res) => {
	const { token, code, email } = req.body;

	try {
		const verifiedUser = jwt.verify(token, process.env.EMAIL_ACTIVATION_SECRET);

		if (verifiedUser.email !== email) {
			return res.status(400).json({
				success: false,
				error: "Invalid token: email mismatch",
			});
		}

		if (verifiedUser.code !== code) {
			return res.status(400).json({
				success: false,
				error: "Code is not correct or expired",
			});
		}

		return res.status(200).json({
			success: true,
			message: "Code verified successfully",
		});
	} catch (error) {
		console.log("Error in verifying the OTP controller:", error.message);

		// Handle token expiration or invalid token error explicitly
		if (error.name === "TokenExpiredError") {
			return res.status(401).json({
				success: false,
				error: "Verification code expired. Please request a new one.",
			});
		}

		if (error.name === "JsonWebTokenError") {
			return res.status(400).json({
				success: false,
				error: "Invalid verification token.",
			});
		}

		// Other errors
		return res.status(500).json({
			success: false,
			error: "Something went wrong. Please try again.",
		});
	}
};

export const registration = asyncWrapper(async (req, res) => {
	const { email, user_name, password, date_of_birth, city, gender } = req.body;

	if (!email || !user_name || !password || !date_of_birth || !gender) {
		return res.status(400).json({ error: "Missing required fields" });
	}

	const existingUser = await User.findOne({ email });
	if (existingUser) {
		return res.status(400).json({ error: "Email already registered" });
	}

	let profileImage = "";
	if (req.file) {
		profileImage = await uploadToCloudinary(
			req.file.buffer,
			req.file.mimetype,
			"users"
		);
	}

	const hashedPassword = await bcrypt.hash(password, 10);
	const newUser = new User({
		email,
		user_name,
		password: hashedPassword,
		date_of_birth,
		city,
		gender,
		profileImage,
	});

	await newUser.save();
	generateTokenAndSetCookie(newUser._id, res);

	res.status(201).json({ success: true, data: newUser });
});

export const forgotPasswordEmail = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found. Please create an account",
      });
    }

    const result = await generateOTP(email);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        message: result.error,
      });
    }

    return res.status(201).json(result);
  } catch (error) {
    console.log("Error in User forgotPasswordEmail controller", error.message);
    res.status(500).json({ error: "Something went wrong. Please try again" });
  }
};

export const verifyForgotPasswordCode = async (req, res) => {
  const { token, code, email } = req.body;

  try {
    const verifiedUser = jwt.verify(token, process.env.EMAIL_ACTIVATION_SECRET);

    const user = await User.findOne({ email });

    if (!user || user.email !== verifiedUser.email) {
      return res.status(400).json({
        success: false,
        error: "Invalid token or user not found",
      });
    }

    if (verifiedUser.code !== code) {
      return res.status(400).json({
        success: false,
        error: "Code is not correct or expired",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Code verified successfully",
    });
  } catch (error) {
    console.log(
      "Error in User verifyForgotPasswordCode controller",
      error.message
    );
    res.status(500).json({ error: "Something went wrong. Please try again" });
  }
};


export const resetPassword = async (res, req) => {
	const { email, new_password } = req.body;

	try {
		const user = await User.findOne({ email });

		const salt = await bcrypt.genSalt(10);
		user.password = await bcrypt.hash(new_password, salt);

		user = await user.save();
		user.password = null;
		return res.status(200).json(user);
	} catch (error) {
		console.log("Error in User resetPassword controller", error.message);
		res.status(500).json({ error: "Something went wrong. Please try again" });
	}
};

export const resendCode = asyncWrapper(async (req, res) => {	
	const { email } = req.body;

	if (!email) {
		return res.status(400).json({
			success: false,
			message: "Email is required to resend the code.",
		});
	}

	await generateOTP(email);
});
