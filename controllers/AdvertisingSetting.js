// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { AdvertiseSettingModel } from '../models/AdvertisingSetting.js';
import { AdvertisingPackageModel } from '../models/AdvertisingPackage.js';

export const addSetting = async (req, res) => {
	try {
		const { notificationImage, shopCategoryLabel, manageNotification, status } = req.body;
		const insertVal = {
			vendorId: req?.user?.id,
			notificationImage,
			manageNotification,
			shopCategoryLabel,
			status
		};
		const advertisingPackage = await new AdvertiseSettingModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Advertising Setting Successfully', advertisingPackage);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateSetting = async (req, res) => {
	try {
		const { id } = req.params;
		const { notificationImage, manageNotification, status } = req.body;

		const updateVal = {
			notificationImage,
			manageNotification,
			status
		};
		const advertiseSetting = await AdvertiseSettingModel.findOneAndUpdate(
			{ _id: id, vendorId: req?.user?.id },
			{ $set: updateVal },
			{ runValidators: true, new: true }
		);
		if (!advertiseSetting) {
			return apiResponse.notFoundResponse(res, 'Advertising setting is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Advertising setting Update Successfully', advertiseSetting);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getSetting = async (req, res) => {
	try {
		const addSetting = await AdvertiseSettingModel.findOne({ vendorId: req?.user?.id, shopCategoryLabel: req?.user?.performingRole });
		if (!addSetting) {
			return apiResponse.notFoundResponse(res, 'Advertise is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Package Delete Successfully', { addSetting: addSetting });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
