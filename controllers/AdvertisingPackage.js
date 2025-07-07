// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { AdvertisingPackageModel } from '../models/AdvertisingPackage.js';

export const addPackage = async (req, res) => {
	try {
		const { name, price, descriptions, status } = req.body;
		const insertVal = {
			name,
			price,
			descriptions,
			status
		};
		const advertisingPackage = await new AdvertisingPackageModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Package Added Successfully', advertisingPackage);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updatePackage = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, price, descriptions, status } = req.body;

		const updateVal = {
			name,
			price,
			descriptions,
			status
		};
		const advertisePackage = await AdvertisingPackageModel.findOneAndUpdate({ _id: id }, { $set: updateVal }, { runValidators: true, new: true });
		if (!advertisePackage) {
			return apiResponse.notFoundResponse(res, 'Advertising package is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Advertising package Update Successfully', advertisePackage);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getPackages = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const packages = await AdvertisingPackageModel.aggregate([
			{
				$match: {
					$or: [{ name: { $regex: keyword, $options: 'i' } }, { status: { $regex: keyword, $options: 'i' } }]
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					package: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			packages: packages[0]?.package,
			totalDoc: packages[0]?.totalCount[0]?.count ? packages[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deletePackage = async (req, res) => {
	try {
		const { id } = req.params;

		const packages = await AdvertisingPackageModel.findByIdAndDelete(id);
		if (!packages) {
			return apiResponse.notFoundResponse(res, 'Package is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Package Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getPackageById = async (req, res) => {
	try {
		const { id } = req.params;

		const packages = await AdvertisingPackageModel.findById(id);

		return apiResponse.successResponseWithData(res, 'Package Delete Successfully', { package: packages });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
