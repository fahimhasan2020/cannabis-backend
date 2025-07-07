export const successResponse = function (res, msg) {
	const data = {
		success: true,
		message: msg
	};
	return res.status(200).json(data);
};

export const successResponseWithData = function (res, msg, data) {
	const resData = {
		success: true,
		message: msg,
		data: data
	};
	return res.status(200).json(resData);
};
export const conditionSuccessResponseWithData = function (res, msg, data) {
	const resData = {
		success: true,
		message: msg,
		data: data
	};
	return res.status(201).json(resData);
};
export const ErrorResponse = function (res, msg) {
	if (msg?.name === 'ValidationError') {
		let error;
		Object.keys(msg.errors).forEach((key) => {
			error = msg.errors[key].message;
		});
		const resData = {
			error: true,
			message: error
		};
		return res.status(400).json(resData);
	} else if (msg?.code === 11000) {
		res.status(500).json({
			status: 'error',
			message: capitalizeFLetter(`${Object.keys(msg?.keyValue)} is already exist!`)
		});
	} else {
		const resData = {
			error: true,
			message: msg
		};
		return res.status(400).json(resData);
	}
};

export const notFoundResponse = function (res, msg) {
	const data = {
		error: true,
		message: msg
	};
	return res.status(404).json(data);
};

export const validationErrorWithData = function (res, msg, data) {
	const resData = {
		error: true,
		message: msg,
		data: data
	};
	return res.status(400).json(resData);
};

export const unauthorizedResponse = function (res, msg, isLoginRedirect = true) {
	const data = {
		error: true,
		isLoginRedirect: isLoginRedirect,
		message: msg
	};
	return res.status(401).json(data);
};
function capitalizeFLetter(str) {
	return str.charAt(0).toUpperCase() + str.slice(1);
}
