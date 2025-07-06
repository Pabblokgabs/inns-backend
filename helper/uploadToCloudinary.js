import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadToCloudinary = async (
	buffer,
	mimetype,
	folder = "uploads"
) => {
	const base64 = `data:${mimetype};base64,${buffer.toString("base64")}`;
	const uploadResult = await cloudinary.uploader.upload(base64, {
		resource_type: mimetype.startsWith("video") ? "video" : "image",
		folder,
		timeout: 60000,
	});
	return uploadResult.secure_url;
};

export default uploadToCloudinary;
