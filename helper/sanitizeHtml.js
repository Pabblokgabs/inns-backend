import sanitizeHtml from "sanitize-html";

const sanitizeInput = (req, res, next) => {
	const sanitize = (value) => {
		if (typeof value === "string") {
			return sanitizeHtml(value, {
				allowedTags: [],
				allowedAttributes: {},
			});
		}
		return value;
	};

	if (req.body) {
		for (let key in req.body) {
			req.body[key] = sanitize(req.body[key]);
		}
	}

	next();
};

export default sanitizeInput;
