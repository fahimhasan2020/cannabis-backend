// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { AdvertiseSettingModel } from '../models/AdvertisingSetting.js';
import { AdvertisingPackageModel } from '../models/AdvertisingPackage.js';
import { AdvertiseModel } from '../models/Advertising.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
export const adCreate = async (req, res) => {
	try {
		const {
			adTitle,
			adBanner,
			description,
			adCategory,
			adFormat,
			targetAudience,
			startAt,
			endAt,
			dailyBudget,
			geoLocation,
			subscribePackage,
			shopCategoryLabel,
			status
		} = req.body;
		const insertVal = {
			vendorId: req?.user?.id,
			shopCategoryLabel,
			adTitle,
			adBanner,
			description,
			adCategory,
			adFormat,
			targetAudience,
			startAt,
			endAt,
			dailyBudget,
			geoLocation,
			subscribePackage,
			status
		};
		const advertise = await new AdvertiseModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Advertise Created Successfully', advertise);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateAd = async (req, res) => {
	try {
		const { id } = req.params;
		const {
			adTitle,
			adBanner,
			description,
			adCategory,
			adFormat,
			targetAudience,
			startAt,
			endAt,
			dailyBudget,
			geoLocation,
			subscribePackage,
			status
		} = req.body;

		const updateVal = {
			adTitle,
			adBanner,
			description,
			adCategory,
			adFormat,
			targetAudience,
			startAt,
			endAt,
			dailyBudget,
			geoLocation,
			subscribePackage,
			status
		};
		const advertise = await AdvertiseModel.findOneAndUpdate(
			{ _id: id, vendorId: req?.user?.vendorId },
			{ $set: updateVal },
			{ runValidators: true, new: true }
		);
		if (!advertise) {
			return apiResponse.notFoundResponse(res, 'Ad Id is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Ad Update Successfully', advertise);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAdvertiseByVendor = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const advertises = await AdvertiseModel.aggregate([
			{
				$match: {
					$or: [{ title: { $regex: keyword, $options: 'i' } }, { status: { $regex: keyword, $options: 'i' } }],
					vendorId: new ObjectId(req?.user?.vendorId),
					shopCategoryLabel: req?.user?.performingRole
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					advertise: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Advertise Get Successfully', {
			advertises: advertises[0]?.advertise,
			totalDoc: advertises[0]?.totalCount[0]?.count ? advertises[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
