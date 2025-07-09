import Owner from "../models/owner.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import generateTokenAndSetCookie from "../lib/utils/generateTokenAndSetCookie.js";
import generateOTP from "../lib/utils/generateAndSendCode.js";
import uploadToCloudinary from "../helper/uploadToCloudinary.js";
import User from "../models/user.model.js";

export const sendingEmailVCode = async (req, res) => {
	try {
		const { email } = req.body;

		if (!email)
			return res
				.status(400)
				.json({ success: false, message: "Email address required!" });

		const existingEmail = await Owner.findOne({ email });
		const isEmailOwner = await User.findOne({ email });

		if (existingEmail || isEmailOwner) {
			return res
				.status(400)
				.json({ success: false, message: "Email is already exist" });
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

		const verifiedOwner = jwt.verify(
			token,
			process.env.EMAIL_ACTIVATION_SECRET
		);

		console.log(verifiedOwner);

		if (verifiedOwner.email !== email)
			return res.status(400).json({
				success: false,
				error: "Invalid token",
			});

		if (verifiedOwner.code !== code) {
			return res.status(400).json({
				success: false,
				error: "Code is not correct or expired",
			});
		}

		return res.status(200).json({
			success: true,
			message: "Code verified succesfull",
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

export const signUp = async (req, res) => {
	try {
		const { first_Name, last_Name, user_Name, phone_number, email, password } =
			req.body;

		if (
			!first_Name ||
			!last_Name ||
			!user_Name ||
			!phone_number ||
			!email ||
			!password
		) {
			return res.status(400).json({
				success: false,
				message: "Missing required fields",
			});
		}

		const existingUserEmail = await Owner.findOne({ email });
		const existingUser_name = await Owner.findOne({ user_Name });
		const existingUserInUsers = await User.findOne({ email });

		if (existingUserInUsers) {
			return res.status(400).json({
				success: false,
				message: "Email already exists in user accounts",
			});
		}

		if (existingUserEmail) {
			return res.status(400).json({
				success: false,
				message: "Email already exists",
			});
		}

		if (existingUser_name) {
			return res.status(400).json({
				success: false,
				message: "User name already taken. Try another one",
			});
		}

		const idDocumentFile = req.files?.idDocument?.[0];
		if (!idDocumentFile) {
			return res.status(400).json({
				success: false,
				message: "ID document is required",
			});
		}

		const idDocumentUrl = await uploadToCloudinary(
			idDocumentFile.buffer,
			idDocumentFile.mimetype,
			"owners/id-documents"
		);

		let profileImageUrl = "";
		const profileImageFile = req.files?.profileImage?.[0];

		if (profileImageFile) {
			profileImageUrl = await uploadToCloudinary(
				profileImageFile.buffer,
				profileImageFile.mimetype,
				"owners/profiles"
			);
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const newOwner = new Owner({
			first_Name,
			last_Name,
			user_Name,
			email,
			phone_number,
			password: hashedPassword,
			profileImage: profileImageUrl,
			idDocumentUrl,
		});

		if (newOwner) {
			await newOwner.save();

			generateTokenAndSetCookie(newOwner._id, res);

			res.status(201).json({
				success: true,
				message: "Owner account created successfully",
				data: {
					_id: newOwner._id,
					email: newOwner.email,
					role: newOwner.role,
				},
			});
		} else {
			res.status(400).json({ success: false, message: "Invalid user data" });
		}
	} catch (error) {
		console.error("Signup error:", error);
		res.status(500).json({
			success: false,
			message: "An error occurred during signup",
			error: error.message,
		});
	}
};

export const forgotPasswordEmail = async (req, res) => {
	try {
		const { email } = req.body;

		const user = await Owner.findOne({ email });

		if (!user)
			return res.status(404).json({
				success: false,
				message: "Email not found. Please create an account",
			});

		generateOTP(email, res);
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

export const verifyForgotPasswordCode = async (req, res) => {
	try {
		const { token, code, email } = req.body;

		const verifiedOwner = jwt.verify(
			token,
			process.env.EMAIL_ACTIVATION_SECRET
		);

		const user = await Owner.findOne({ email });

		if (user.email !== verifiedOwner.email)
			return res.status(400).json({
				success: false,
				error: "Invalid token",
			});

		if (verifiedOwner.code !== code)
			return res.status(400).json({
				success: false,
				error: "Code is not correct or expired",
			});

		return res.status(201).json({
			success: true,
			message: "Code verified succesfull",
		});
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

export const resetPassword = async (req, res) => {
	try {
		const { email, new_password } = req.body;

		const user = await Owner.findOne({ email });

		const salt = await bcrypt.genSalt(10);
		user.password = await bcrypt.hash(new_password, salt);

		user = await user.save();
		user.password = null;
		return res.status(200).json(user);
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

export const resendCode = async (req, res) => {
	try {
		const { email } = req.body;

		if (!email) {
			return res.status(400).json({
				success: false,
				message: "Email is required to resend the code.",
			});
		}

		await generateOTP(email);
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
