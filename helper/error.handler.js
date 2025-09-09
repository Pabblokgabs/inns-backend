const errorHandler = (error, req, res, next) => {
	console.error(error);

	const statusCode = error.statusCode || 500;
	const message = error.message || "Internal Server Error";

	return res.status(statusCode).json({
		success: false,
		message: "An error occurred while processing your request.",
		error: message,
	});
};

export default errorHandler;
