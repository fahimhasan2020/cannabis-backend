// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { AccessoriesVendorModel } from '../models/AccessoriesVendor.js';
import { CannabisVendorModel } from '../models/CannabisVendor.js';
import { SeedVendorModel } from '../models/SeedVendor.js';
// import { uploadS3 } from '../helpers/upload.js';
import { SiteSettingModel } from '../models/SiteSettings.js';
import { UserModel } from '../models/UserModel.js';
import Obj from 'mongoose';
import jwt from 'jsonwebtoken';
import { BrandsVendorModel } from '../models/BrandsVendor.js';
const ObjectId = Obj.Types.ObjectId;
//new
export const updateSiteSetting = async (req, res) => {
	try {
		const {
			email,
			phone,
			initialDeliveryCharge,
			deliveryCharge,
			serviceFee,
			driverFee,
			vendorMonthlyFee,
			driverPaymentProcessingFee,
			orderTax,
			appCoupon
		} = req.body;

		const updateVal = {
			email,
			phone,
			initialDeliveryCharge,
			deliveryCharge,
			serviceFee,
			driverFee,
			vendorMonthlyFee,
			driverPaymentProcessingFee,
			orderTax,
			appCoupon
		};
		const siteSetting = await SiteSettingModel.findOneAndUpdate({}, { $set: updateVal }, { runValidators: true, new: true });
		if (!siteSetting) {
			return apiResponse.notFoundResponse(res, 'Site Setting is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Site Setting Added Successfully', siteSetting);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getSiteSetting = async (req, res) => {
	try {
		const siteSetting = await SiteSettingModel.findOne();
		if (!siteSetting) {
			return apiResponse.notFoundResponse(res, 'Site Setting is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Site Setting Get Successfully', siteSetting);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateStoreSiteSetting = async (req, res) => {
	try {
		const {
			storeProfileLogo,
			storeBanner,
			businessName,
			phone,
			businessAddress,
			websiteUrl,
			instaGramProfile,
			facebookProfile,
			operationalHours,
			deliveryHours
		} = req.body;
		const updateVal = {
			storeProfileLogo,
			storeBanner,
			websiteUrl,
			vendorId: req?.user?.id,
			instaGramProfile,
			facebookProfile,
			operationalHours,
			deliveryHours
		};
		const updateVendorUserVal = {
			businessName,
			phone,
			businessAddress
		};
		const user = await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.vendorId) }, updateVendorUserVal, {
			runValidators: true,
			new: true
		});
		let siteSetting;
		if (req?.user?.performingRole === 'cannabis') {
			siteSetting = await CannabisVendorModel.findOneAndUpdate({ vendorId: new ObjectId(req?.user?.vendorId) }, updateVal, {
				runValidators: true,
				upsert: true,
				new: true
			}).select({ vendorId: 0, contactPerson: 0, licenseNumber: 0, taxIdNumber: 0, licenseNumber: 0 });
		} else if (req?.user?.performingRole === 'accessories') {
			siteSetting = await AccessoriesVendorModel.findOneAndUpdate({ vendorId: new ObjectId(req?.user?.vendorId) }, updateVal, {
				runValidators: true,
				upsert: true,
				context: 'query',
				new: true
			}).select({ vendorId: 0, contactPerson: 0, licenseNumber: 0, taxIdNumber: 0, licenseNumber: 0 });
		} else if (req?.user?.performingRole === 'seeds') {
			siteSetting = await SeedVendorModel.findOneAndUpdate({ vendorId: new ObjectId(req?.user?.vendorId) }, updateVal, {
				runValidators: true,
				upsert: true,
				new: true
			}).select({ vendorId: 0, contactPerson: 0, licenseNumber: 0, taxIdNumber: 0, licenseNumber: 0 });
		} else if (req?.user?.performingRole === 'brand') {
			siteSetting = await BrandsVendorModel.findOneAndUpdate({ vendorId: new ObjectId(req?.user?.vendorId) }, updateVal, {
				runValidators: true,
				upsert: true,
				new: true
			}).select({ vendorId: 0, contactPerson: 0, licenseNumber: 0, taxIdNumber: 0, licenseNumber: 0 });
		}
		const userData = {
			id: user?._id,
			vendorId: user?._id,
			email: user?.email,
			fullName: user?.fullName,
			phone: user?.phone,
			role: user?.role,
			performingRole: user?.performingRole,
			status: user?.status
		};
		//Prepare JWT token for authentication
		const jwtPayload = userData;
		const jwtData = {
			expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
		};
		const secret = process.env.JWT_SECRET;
		//Generated JWT token with Payload and secret.
		const refreshToken = jwt.sign(jwtPayload, secret, jwtData);

		const data = {
			refreshToken
		};
		await UserModel.findOneAndUpdate(
			{ _id: new ObjectId(req?.user?.vendorId) },
			{ $push: { loggedInDevices: { refreshToken: refreshToken, status: 'active' } } }
		);
		// Object.assign(siteSetting, updateVal);
		// await siteSetting.save();
		return apiResponse.successResponseWithData(res, 'Site Setting Added Successfully', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getSiteSettingforStore = async (req, res) => {
	try {
		const user = await UserModel.findOne({ _id: new ObjectId(req?.user?.vendorId) });
		let siteSetting;
		if (req?.user?.performingRole === 'cannabis') {
			siteSetting = await CannabisVendorModel.findOne({ vendorId: new ObjectId(req?.user?.vendorId) }).select({
				vendorId: 0,
				contactPerson: 0,
				licenseNumber: 0,
				taxIdNumber: 0,
				licenseNumber: 0
			});
		} else if (req?.user?.performingRole === 'accessories') {
			siteSetting = await AccessoriesVendorModel.findOne({ vendorId: new ObjectId(req?.user?.vendorId) }).select({
				vendorId: 0,
				contactPerson: 0,
				licenseNumber: 0,
				taxIdNumber: 0,
				licenseNumber: 0
			});
		} else if (req?.user?.performingRole === 'seeds') {
			siteSetting = await SeedVendorModel.findOne({ vendorId: new ObjectId(req?.user?.vendorId) }).select({
				vendorId: 0,
				contactPerson: 0,
				licenseNumber: 0,
				taxIdNumber: 0,
				licenseNumber: 0
			});
		}
		const data = {
			storeProfileLogo: siteSetting?.storeProfileLogo,
			storeBanner: siteSetting?.storeBanner,
			businessName: user?.businessName,
			phone: user?.phone,
			businessAddress: user?.businessAddress,
			websiteUrl: siteSetting?.websiteUrl,
			instaGramProfile: siteSetting?.instaGramProfile,
			facebookProfile: siteSetting?.facebookProfile,
			operationalHours: siteSetting?.operationalHours,
			deliveryHours: siteSetting?.deliveryHours
		};
		return apiResponse.successResponseWithData(res, 'Site Setting Get Successfully', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
