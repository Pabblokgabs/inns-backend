import jwt from "jsonwebtoken";

const generateTokenAndSetCookie = (userId, res) => {
	const tokenTTL = 7 * 24 * 60 * 60 * 1000;

	const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
		expiresIn: "7d",
	});

	res.cookie("accessToken", token, {
		maxAge: tokenTTL,
		httpOnly: true,
		sameSite: "strict",
		secure: process.env.NODE_ENV !== "development",
	});
};

export default generateTokenAndSetCookie;
