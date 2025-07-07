import * as apiResponse from '../helpers/apiResponse.js';
export const health = async (req, res) => {
	try {
		return apiResponse.successResponse(res, 'Server Running Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
