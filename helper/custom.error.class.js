class CustomAPIError extends Error {
	constructor(success, message, statusCode) {
		super(message);
		this.success = success;
		this.statusCode = statusCode;
	}
}

const createCustomError = (success, message, statusCode) => {
	return new CustomAPIError(success, message, statusCode);
};

export { createCustomError, CustomAPIError };
