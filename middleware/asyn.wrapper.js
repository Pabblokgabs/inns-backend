const asyncWrapper = (func) => {
	return async (req, res, next) => {
		try {
			await func(req, res, next);
		} catch (error) {
			res.status(500).json({
				success: false,
				message: 'An error occurred while processing your request.',
				error: error.message || 'Internal Server Error'
			});
		}
	};
};

export default asyncWrapper;
