import User from "../models/user.model.js";
import Owner from "../models/owner.model.js";
import jwt from "jsonwebtoken";

const protectedRoute = async (req, res, next) => {
	try {
		const token = req.cookies.accessToken;

		if (!token) {
			return res.status(401).json({ error: "Unauthorized: No Token Provided" });
		}

		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		if (!decoded) {
			return res.status(401).json({ error: "Unauthorized: Invalid Token" });
		}

		const userId = decoded.userId;

		let user = await User.findById(userId).select("-password");

		if (!user) {
			user = await Owner.findById(userId).select("-password");
		}

		if (!user) {
			return res.status(401).json({ error: "User not found" });
		}

		req.user = user;
		next();
	} catch (error) {
		console.log("Error in protectedRoute middleware", error.message);
		return res.status(500).json({ error: "Internal Server Error" });
	}
};

export default protectedRoute;
