import express from "express";
import {
	registration,
	sendingEmailOTP,
	verifyOTP,
} from "../controllers/auth.controller.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/email", sendingEmailOTP);
router.post("/otp-verification", verifyOTP);
router.post("/sign-up", upload.single("profileImage"), registration);

export default router;
