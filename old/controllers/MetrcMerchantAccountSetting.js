import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import Obj from 'mongoose';
import { AeroPayMerchantAccountSettingModel } from '../models/AeroPayMerchantAccountSetting.js';
import axios from 'axios';
import { shopifyMerchantAccountSettingModel } from '../models/ShopifyMerchantAccount.js';
import { metrcAdminMerchantAccountSettingModel } from '../models/MetrcAdminMerchantAccount.js';
import { metrcVendorMerchantAccountSettingModel } from '../models/MetrcVendorMerchantAccount.js';
import { TaxAndFeesModel } from '../models/TaxAndFees.js';
const ObjectId = Obj.Types.ObjectId;
//new API
export const adminSetupAccount = async (req, res) => {
	try {
		const { metrcVendorApiKey, state, sandboxUrl, status } = req.body;
		const insertVal = {
			metrcVendorApiKey,
			state,
			sandboxUrl,
			status
		};
		const setup = await metrcAdminMerchantAccountSettingModel(insertVal).save();

		return apiResponse.successResponseWithData(res, 'Dropz Merchant Account Setup Successfully', setup);
	} catch (err) {
		// logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAllMerchant = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const accounts = await metrcAdminMerchantAccountSettingModel.aggregate([
			{
				$match: {
					$or: [
						{ metrcVendorApiKey: { $regex: keyword, $options: 'i' } },
						{ state: { $regex: keyword, $options: 'i' } },
						{ sandboxUrl: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					]
				}
			},

			{ $sort: { _id: -1 } },
			{
				$facet: {
					account: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Accounts Get Successfully', {
			accounts: accounts[0]?.account,
			totalDoc: accounts[0]?.totalCount[0]?.count ? accounts[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getMerchant = async (req, res) => {
	try {
		const { id } = req?.params;
		const account = await metrcAdminMerchantAccountSettingModel.findOne({ _id: id });

		return apiResponse.successResponseWithData(res, 'Dropz Merchant account get successfully', account);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateMerchantAccount = async (req, res) => {
	try {
		const { id } = req.params;
		const { metrcVendorApiKey, state, sandboxUrl, status } = req.body;

		const updateVal = {
			metrcVendorApiKey,
			state,
			sandboxUrl,
			status
		};
		const account = await metrcAdminMerchantAccountSettingModel
			.findOneAndUpdate({ _id: id }, { $set: updateVal }, { runValidators: true, new: true })
			.select({ metrcVendorApiKey: 0 });
		return apiResponse.successResponseWithData(res, 'Dropz Merchant Account Update Successfully', account);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const vendorSetupAccount = async (req, res) => {
	try {
		const { metrcUserApiKey, metrcVendor, licenseNumber, status } = req.body;
		const insertVal = {
			metrcUserApiKey,
			metrcVendor,
			licenseNumber,
			status,
			user: req?.user?.id
		};

		const setup = await metrcVendorMerchantAccountSettingModel
			.findOneAndUpdate({ user: req?.user?.id }, insertVal, { upsert: true, new: true })
			.select({ metrcUserApiKey: 0 });

		const feesAndTaxes = await TaxAndFeesModel.findOne({ vendor: req?.user?.id });
		if (!feesAndTaxes) {
			await TaxAndFeesModel.findOneAndUpdate(
				{ vendor: req?.user?.id },
				{
					vendor: req?.user?.id,
					processingFee: 0,
					multiplier: 2.6,
					stateSaleTax: 10,
					stateExciseTax: 15,
					localExciseTex: 0
				},
				{
					runValidators: true,
					upsert: true,
					new: true
				}
			);
		}

		return apiResponse.successResponseWithData(res, 'Dropz Merchant Account Setup Successfully', setup);
	} catch (err) {
		// logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getRegisteredState = async (req, res) => {
	try {
		const account = await metrcAdminMerchantAccountSettingModel.find({ status: 'active' }).select({ state: 1 });
		return apiResponse.successResponseWithData(res, 'Registered State', account);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getVendorWiseMetrcAcc = async (req, res) => {
	try {
		const account = await metrcVendorMerchantAccountSettingModel.findOne({
			user: new ObjectId(req?.user?.id)
		});
		if (!account) {
			return apiResponse.successResponseWithData(res, 'Dropz Merchant Account Get Successfully', null);
		}
		const transformedData = {
			_id: account?._id,
			user: account?.user,
			__v: account?.__v,
			createdAt: account?.createdAt,
			updatedAt: account?.updatedAt,
			status: account?.status,
			metrcVendor: account?.metrcVendor?._id,
			metrcVendorState: account?.metrcVendor?.state
		};

		return apiResponse.successResponseWithData(res, 'Dropz Merchant Account Get Successfully', transformedData);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
