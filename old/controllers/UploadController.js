import { uploadS3 } from '../helpers/upload.js';
import * as apiResponse from '../helpers/apiResponse.js';

export const uploadPhoto = async (req, res) => {
	try {
		if (!req.file) {
			return apiResponse.ErrorResponse(res, 'Missing photo file! please select photo');
		}
		const file = req.file;
		const value = file;
		const upload = {
			type: 'photo',
			name: value.name || file.filename,
			originalName: file.originalname,
			mimeType: file.mimetype,
			originalPath: file.path,
			filePath: file.path
		};

		const data = await uploadS3(upload);

		return apiResponse.successResponseWithData(res, 'Photo uploaded successfully', data);
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};

export const uploadFile = async (req, res) => {
	try {
		if (!req.file) {
			return apiResponse.ErrorResponse(res, 'Missing photo file! please select photo');
		}
		const file = req.file;
		const value = file;
		const upload = {
			type: 'file',
			name: value.name || file.filename,
			originalName: file.originalname,
			mimeType: file.mimetype,
			originalPath: file.path,
			filePath: file.path
		};

		const data = await uploadS3(upload);

		return apiResponse.successResponseWithData(res, 'File uploaded successfully', data);
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};
