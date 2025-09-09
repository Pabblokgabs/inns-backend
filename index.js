import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";

// security parkages
import cors from "cors";
import helmet from "helmet";
import rateLimiter from "express-rate-limit";
import sanitizeInput from "./helper/sanitizeHtml.js";

// routes
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import ownerAuthRoutes from "./routes/owner.auth.routes.js";
import ownerRoutes from "./routes/owner.routes.js";
import commonRoutes from "./routes/common.auth.routes.js";

import connectMongoDB from "./lib/connectMongoDB.js";
import errorHandler from "./helper/error.handler.js";
import notFound from "./middleware/not.found.js";

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(helmet());
app.use(
	cors({
		origin: process.env.CLIENT_URI,
		credentials: true,
	})
);
app.use(sanitizeInput);
app.use(cookieParser());
app.use(
	rateLimiter({
		windowMs: 15 * 60 * 1000,
		max: 100,
	})
);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/owner/auth", ownerAuthRoutes);
app.use("/api/v1/owner", ownerRoutes);
app.use("/api/v1/auth", commonRoutes);

app.use(notFound())
app.use(errorHandler())

const start = async () => {
	try {
		await connectMongoDB(process.env.MONGO_URI);
		app.listen(PORT, () => {
			console.log(`app is running on port ${PORT}...`);
		});
	} catch (error) {
		console.log(error);
	}
};

start();
