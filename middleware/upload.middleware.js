import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
	const allowedTypes = [
		"image/jpeg",
		"image/png",
		"image/webp",
		"application/pdf",
		"video/mp4",
		"video/quicktime",
	];
	if (allowedTypes.includes(file.mimetype)) {
		cb(null, true);
	} else {
		cb(new Error("Unsupported file type."), false);
	}
};

const upload = multer({
	storage,
	limits: {
		fileSize: 30 * 1024 * 1024, // 30MB max per file
	},
	fileFilter,
});

export default upload;
