import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import Obj from 'mongoose';
import { AeroPayMerchantAccountSettingModel } from '../models/AeroPayMerchantAccountSetting.js';
import axios from 'axios';
import { UserModel } from '../models/UserModel.js';
const ObjectId = Obj.Types.ObjectId;
//new API
export const setupAccount = async (req, res) => {
	try {
		const { apiKey, apiSecret, merchantId } = req.body;

		const options = {
			method: 'POST',
			headers: { 'accept': 'application/json', 'Content-Type': 'application/json' },
			body: JSON.stringify({ scope: 'merchant', api_key: apiKey, api_secret: apiSecret, id: merchantId })
		};

		fetch(`${process.env.AEROPAY_API_ENDPOINT}/token`, options)
			.then((resp) => resp.json())
			.then(async (resp) => {
				if (resp.token) {
					const insertVal = {
						apiKey,
						apiSecret,
						type: req?.user?.performingRole === 'admin' ? 'admin' : 'vendor',
						user: req?.user?.id,
						merchantId
					};
					const setup = await AeroPayMerchantAccountSettingModel.findOneAndUpdate({ user: req?.user?.id }, insertVal, { upsert: true, new: true });
					await UserModel.findOneAndUpdate({ _id: req?.user?.id }, { isAeropaySetup: true }, { new: true });

					return apiResponse.successResponseWithData(res, 'Merchant Account Setup Successfully', setup);
				} else {
					return apiResponse.ErrorResponse(res, resp?.error?.message);
				}
			})
			.catch((err) => {
				return apiResponse.ErrorResponse(res, err?.response?.data?.message ? err?.response?.data?.message : 'Something went wrong');
			});
	} catch (err) {
		// logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getMerchant = async (req, res) => {
	try {
		const account = await AeroPayMerchantAccountSettingModel.findOne({ user: req?.user?.id });

		return apiResponse.successResponseWithData(res, 'Merchant account get successfully', account);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const aeroPayTokenGeneration = async (createdBy, scope, userId) => {
	try {
		let account;
		if (createdBy === 'admin') {
			account = await AeroPayMerchantAccountSettingModel.findOne({ type: 'admin' });
		} else {
			account = await AeroPayMerchantAccountSettingModel.findOne({ user: createdBy });
		}
		if (!account) {
			return { success: false, error: 'This vendor does not setup aeropay merchant account yet. So you cant associated with this merchant.' };
		}
		const options = {
			method: 'POST',
			url: `${process.env.AEROPAY_API_ENDPOINT}/token`,
			headers: { 'accept': 'application/json', 'Content-Type': 'application/json' },
			data: { scope: scope, api_key: account?.apiKey, api_secret: account?.apiSecret, id: account?.merchantId, userId }
		};

		const response = await axios.request(options);
		if (response?.data?.error) {
			return { success: false, error: response?.data?.error?.message };
		}
		return { success: true, token: response?.data?.token };
	} catch (err) {
		logger.error(err);
		return { success: false, error: err?.message };
	}
};
