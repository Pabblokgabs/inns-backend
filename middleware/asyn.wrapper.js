const asyncWrapper = (func) => {
	return async (req, res, next) => {
		try {
			await func(req, res, next);
		} catch (error) {
			console.error(error);

			const statusCode = error.statusCode || 500;
			const message = error.message || "Internal Server Error";

			res.status(statusCode).json({
				success: false,
				message: "An error occurred while processing your request.",
				error: message,
			});
		}
	};
};

export default asyncWrapper;
