import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import Obj from 'mongoose';
import { aeroPayTokenGeneration } from './AeropayMerchantAccountSetting.js';
import { AeropayUserAccount } from '../models/AeroPayUserAccount.js';
import axios from 'axios';
import { UserModel } from '../models/UserModel.js';
import { AeroPayMerchantAccountSettingModel } from '../models/AeroPayMerchantAccountSetting.js';
const ObjectId = Obj.Types.ObjectId;
//new API
export const createOrAssignUser = async (firstName, lastName, email, phone, type, droppzCustomerId, createdBy) => {
	try {
		const token = await aeroPayTokenGeneration(createdBy, 'merchant');
		if (!token?.success) {
			return { success: false, error: token?.error };
		}

		const options = {
			method: 'POST',
			url: `${process.env.AEROPAY_API_ENDPOINT}/user`,
			headers: {
				'accept': 'application/json',
				'Content-Type': 'application/json',
				'authorizationToken': `Bearer ${token?.token}`,
				'X-API-Version': '1.1'
			},
			data: {
				first_name: firstName,
				last_name: lastName,
				phone_number: phone,
				email: email,
				type: type
			}
		};

		const response = await axios.request(options); // Wait for the request to complete
		if (response?.data?.error) {
			return { success: false, error: response?.data };
		}
		const resp = response?.data?.user ? response?.data?.user : response?.data?.existingUser;

		const insertVal = {
			userId: resp?.userId,
			firstName: resp?.firstName,
			lastName: resp?.lastName,
			email: resp?.email,
			bankAccounts: resp?.bankAccounts,
			user: droppzCustomerId,
			associatedMerchant: createdBy,
			type: resp?.type,
			aeropassUUID: resp?.aeropassUUID
		};
		await AeropayUserAccount.findOneAndUpdate({ userId: resp?.userId, user: droppzCustomerId }, insertVal, {
			runValidators: true,
			upsert: true,
			new: true
		});
		if (response?.data?.existingUser) {
			return response?.data; // Explicitly return data for existing users
		}
		// await AeropayUserAccount(insertVal).save();
		// return { success: true, message: 'User created successfully', data: resp }; // Return success info
	} catch (err) {
		logger.error(err);
		return { success: false, error: err }; // Return error for better handling
	}
};

// export const createOrAssignUser = async (firstName, lastName, email, phone, type, droppzCustomerId, createdBy) => {
// 	try {
// 		const token = await aeroPayTokenGeneration(createdBy, 'merchant');
// 		const options = {
// 			method: 'POST',
// 			url: `${process.env.AEROPAY_API_ENDPOINT}/user`,
// 			headers: {
// 				'accept': 'application/json',
// 				'Content-Type': 'application/json',
// 				'authorizationToken': `Bearer ${token}`,
// 				'X-API-Version': ' 1.1'
// 			},
// 			data: {
// 				first_name: firstName,
// 				last_name: lastName,
// 				phone_number: phone,
// 				email: email,
// 				type: type
// 			}
// 		};

// 		axios
// 			.request(options)
// 			.then(async (response) => {
// 				const resp = response?.data?.user;

// 				if (response?.data?.existingUser) {
// 					return response?.data;
// 				}
// 				const insertVal = {
// 					userId: resp?.userId,
// 					firstName: resp?.firstName,
// 					lastName: resp?.lastName,
// 					email: resp?.email,
// 					bankAccounts: resp?.bankAccounts,
// 					user: droppzCustomerId,
// 					associatedMerchant: createdBy,
// 					type: resp?.type,
// 					aeropassUUID: resp?.aeropassUUID
// 				};

// 				await AeropayUserAccount(insertVal).save();
// 			})
// 			.catch((err) => {
// 				logger.error(err);
// 				return err;
// 			});
// 	} catch (err) {
// 		logger.error(err);
// 		return err;
// 	}
// };

export const createOrAssignUserAPI = async (req, res) => {
	try {
		let { createdBy } = req?.body;
		let performingRole;
		if (createdBy === 'admin') {
			const admin = await UserModel.findOne({ performingRole: 'admin' });
			createdBy = admin?._id;
			performingRole = admin?.performingRole;
		} else {
			const vendor = await UserModel.findOne({ _id: createdBy });
			createdBy = vendor?._id;
			performingRole = vendor?.performingRole;
		}
		if (!createdBy) {
			return apiResponse.notFoundResponse(res, 'Associated Merchant Information Not Found!');
		}
		const user = await UserModel.findOne({ _id: new ObjectId(req?.user?.id) });

		if (performingRole !== 'cannabis' && performingRole !== 'admin') {
			const checkAeropayAccountExist = await AeroPayMerchantAccountSettingModel.findOne({ user: createdBy });
			if (!checkAeropayAccountExist) {
				const admin = await UserModel.findOne({ performingRole: 'admin' });
				createdBy = admin?._id;
			}
		}
		const account = await createOrAssignUser(
			user?.fullName?.split(' ').slice(0, -1).join(' '),
			user?.fullName?.split(' ').slice(-1).join(' '),
			user?.email,
			user?.phone,
			'consumer',
			user?._id,
			createdBy
		);
		if (account?.error) {
			return apiResponse.ErrorResponse(res, account?.error);
		}

		return apiResponse.successResponseWithData(res, 'User aeropay account assigned successfully', account);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getUserAccount = async (req, res) => {
	try {
		console.log('req?.user?.id=get-user ', req?.user?.id);

		const account = await AeropayUserAccount.findOne({ user: req?.user?.id });
		if (!account) {
			return apiResponse.successResponseWithData(res, 'User aeropay account get successfully', account);
		}
		const token = await aeroPayTokenGeneration(account?.associatedMerchant?._id, 'userForMerchant', account?.userId);
		const options = {
			method: 'GET',
			url: `${process.env.AEROPAY_API_ENDPOINT}/user`,
			headers: {
				'accept': 'application/json',
				'Content-Type': 'application/json',
				'authorizationToken': `Bearer ${token?.token}`
			}
		};

		axios
			.request(options)
			.then(async (response) => {
				const resp = response?.data?.user;
				const updateval = {
					userId: resp?.userId,
					firstName: resp?.firstName,
					lastName: resp?.lastName,
					email: resp?.email,
					bankAccounts: resp?.bankAccounts,
					user: req?.user?.id,
					type: resp?.type,
					aeropassUUID: resp?.aeropassUUID
				};
				const account = await AeropayUserAccount.findOneAndUpdate({ user: req?.user?.id }, updateval, { new: true });
				return apiResponse.successResponseWithData(res, 'User aeropay account get successfully', account);
			})
			.catch((err) => {
				logger.error(err);
				// For Customer app developer request sending null instead of aeropay error message
				return apiResponse.successResponseWithData(res, 'User aeropay account get successfully', null);
				// return apiResponse.ErrorResponse(res, err?.response?.data?.message ? err?.response?.data?.message : 'Something went wrong');
			});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const bankAggregatorCredential = async (req, res) => {
	try {
		const redirectURI = req?.query?.redirectURI;

		const account = await AeropayUserAccount.findOne({ user: req?.user?.id });
		const token = await aeroPayTokenGeneration(account?.associatedMerchant?._id, 'userForMerchant', account?.userId);

		const options = {
			method: 'GET',
			url: `${process.env.AEROPAY_API_ENDPOINT}/aggregatorCredentials`,
			params: { aggregator: 'aerosync', redirectURI: redirectURI },
			headers: { 'accept': 'application/json', 'Content-Type': 'application/json', 'authorizationToken': `Bearer ${token?.token}` }
		};

		axios
			.request(options)
			.then((response) => {
				return apiResponse.successResponseWithData(res, 'Bank aggregator link send successfully', response?.data);
			})
			.catch((err) => {
				return apiResponse.ErrorResponse(res, err?.response?.data?.message ? err?.response?.data?.message : 'Something went wrong');
			});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const linkAccountFromAggregator = async (req, res) => {
	try {
		const { userId, userPassword } = req.body;

		const account = await AeropayUserAccount.findOne({ user: req?.user?.id });
		const token = await aeroPayTokenGeneration(account?.associatedMerchant?._id, 'userForMerchant', account?.userId);
		const options = {
			method: 'POST',
			url: `${process.env.AEROPAY_API_ENDPOINT}/linkAccountFromAggregator`,
			headers: { 'accept': 'application/json', 'Content-Type': 'application/json', 'authorizationToken': `Bearer ${token?.token}` },
			data: { user_id: userId, user_password: userPassword, aggregator: 'aerosync' }
		};

		axios
			.request(options)
			.then(async (response) => {
				return apiResponse.successResponseWithData(res, 'Bank account aggregated successfully', response?.data);
			})
			.catch((err) => {
				return apiResponse.ErrorResponse(res, err?.response?.data?.message ? err?.response?.data?.message : 'Something went wrong');
			});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const confirmUser = async (req, res) => {
	try {
		let { userId, code, createdBy } = req?.body;

		if (!createdBy) {
			return apiResponse.notFoundResponse(res, 'Associated Merchant Information Not Found!');
		}
		let createdAccount;
		if (createdBy === 'admin') {
			createdAccount = await AeroPayMerchantAccountSettingModel.findOne({ type: 'admin' });
		} else {
			createdAccount = await AeroPayMerchantAccountSettingModel.findOne({ user: createdBy });
		}
		const token = await aeroPayTokenGeneration(createdBy, 'merchant');

		const options = {
			method: 'POST',
			url: `${process.env.AEROPAY_API_ENDPOINT}/confirmUser`,
			headers: {
				'accept': 'application/json',
				'Content-Type': 'application/json',
				'authorizationToken': `Bearer ${token?.token}`,
				'X-API-Version': '1.1'
			},
			data: {
				userId: userId, // userId of user
				code: code
			}
		};

		const response = await axios.request(options); // Wait for the request to complete
		const resp = response?.data;
		if (resp.success && resp.error === null) {
			await AeropayUserAccount.findOneAndUpdate({ user: req?.user?.id }, { associatedMerchant: createdAccount?.user }, { new: true });
			return apiResponse.successResponseWithData(res, 'OTP verified successfully', resp);
		} else {
			logger.error(resp.error);
			return apiResponse.ErrorResponse(res, 'Invalid OTP');
		}
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const unVerifyUser = async (req, res) => {
	try {
		const user = await AeropayUserAccount.findOne({ user: req?.user?.id });
		if (!user) {
			return apiResponse.ErrorResponse(res, 'User is not found.');
		}
		const token = await aeroPayTokenGeneration(user?.associatedMerchant, 'merchant');
		const merchant = await AeroPayMerchantAccountSettingModel.findOne({ user: user?.associatedMerchant }).select({ merchantId: 1 });
		const options = {
			method: 'DELETE',
			url: `${process.env.AEROPAY_API_ENDPOINT}/userMerchantVerification`,
			headers: {
				'accept': 'application/json',
				'Content-Type': 'application/json',
				'authorizationToken': `Bearer ${token?.token}`,
				'X-API-Version': '1.1'
			},
			data: {
				userId: user?.userId, // userId of user
				code: merchant?.merchantId
			}
		};

		const response = await axios.request(options); // Wait for the request to complete
		const resp = response?.data;
		return apiResponse.successResponseWithData(res, 'Unverified successfully', resp);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const isVendorAccountExist = async (req, res) => {
	try {
		const { id } = req?.params;
		const account = await AeroPayMerchantAccountSettingModel.findOne({ user: new ObjectId(id) });

		return apiResponse.successResponseWithData(res, 'Aeropay vendor data get successfully.', { isVendorAccountExist: account ? true : false });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
