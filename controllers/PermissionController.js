// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
// import { uploadS3 } from '../helpers/upload.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
import { PermissionModel } from '../models/PermissionModel.js';

export const addFeature = async (req, res) => {
	try {
		const { name, features } = req.body;
		const insertVal = {
			name: name,
			feature: features,
			status: 'active'
		};
		const feature = await new PermissionModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Fature Added Successfully', feature);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateFeature = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, features, status } = req.body;

		const updateVal = {
			name,
			feature: features,
			status
		};
		const feature = await PermissionModel.findOneAndUpdate({ _id: id }, { $set: updateVal }, { new: true, runValidators: true });
		if (!feature) {
			return apiResponse.notFoundResponse(res, 'Feature is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Feature Update Successfully', feature);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getFeature = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const feature = await PermissionModel.aggregate([
			{
				$match: {
					$or: [{ name: { $regex: keyword, $options: 'i' } }, { status: { $regex: keyword, $options: 'i' } }]
				}
			},
			{ $limit: limit },
			{ $skip: skip },
			{ $sort: { _id: -1 } }
		]);

		let totalDoc = await PermissionModel.countDocuments();

		return apiResponse.successResponseWithData(res, 'Feature Get Successfully', { feature, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getActiveFeature = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const feature = await PermissionModel.aggregate([
			{
				$match: {
					status: 'active'
				}
			},
			{ $limit: limit },
			{ $skip: skip },
			{ $sort: { _id: -1 } }
		]);

		let totalDoc = await PermissionModel.countDocuments();

		return apiResponse.successResponseWithData(res, 'Feature Get Successfully', { feature, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deleteFeature = async (req, res) => {
	try {
		const { id } = req.params;

		const feature = await PermissionModel.findByIdAndDelete(id);
		if (!feature) {
			return apiResponse.notFoundResponse(res, 'Feature is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Feature Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
