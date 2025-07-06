import express from "express";
import {
	signUp,
	sendingEmailVCode,
	forgotPasswordEmail,
	verifyForgotPasswordCode,
	resetPassword,
	verifyOTP,
} from "../controllers/owner.auth.controller.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/email", sendingEmailVCode);
router.post("/verify", verifyOTP);
router.post(
	"/register",
	upload.fields([
		{ name: "profileImage", maxCount: 1 },
		{ name: "idDocument", maxCount: 1 },
	]),
	signUp
);
router.post("/forgot-password", forgotPasswordEmail);
router.post("/verify/forgot-password-email", verifyForgotPasswordCode);
router.post("/reset-password", resetPassword);

export default router;
