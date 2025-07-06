import { CustomAPIError } from "./custom.error.class.js";

const errorHandler = (error, req, res, next) => {
	if (error instanceof CustomAPIError) {
		return res.status(error.statusCode).json({
			success: error.success,
			message: error.message,
		});
	}

	return res.status(500).json({
		success: false,
		message: "Something went wrong. Please try again later.",
	});
};

export default errorHandler;
