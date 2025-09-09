import express from "express";
import {
	getMe,
	login,
	logout,
	forgotPasswordEmail,
	resendCode,
	resetPassword,
	verifyForgotPasswordCode,
} from "../controllers/common.controller.js";
import protectedRoute from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/signin", login);
router.post("/logout", logout);
router.get("/me", protectedRoute, getMe);
router.post("/resend/password", resendCode);
router.post("/fp/email", forgotPasswordEmail);
router.post("/fp/verify", verifyForgotPasswordCode);
router.post("/reset-password", resetPassword);

export default router;
