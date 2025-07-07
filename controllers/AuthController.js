import * as apiResponse from '../helpers/apiResponse.js';
import url from 'url';
import { UserModel } from '../models/UserModel.js';
import bcrypt from 'bcrypt';
import { send } from '../helpers/mailer.js';
import { logger } from '../helpers/logger.js';
// import { uploadS3 } from '../helpers/upload.js';
import jwt from 'jsonwebtoken';
import { VendorUserModel } from '../models/VendorUserModel.js';
import { CannabisVendorModel } from '../models/CannabisVendor.js';
import Obj from 'mongoose';
import { BrandsVendorModel } from '../models/BrandsVendor.js';
import { PaymentMethodModel } from '../models/PaymentMethodModel.js';
import { CustomerModel } from '../models/Customer.js';
import { DriverModel } from '../models/Driver.js';
import { AccessoriesVendorModel } from '../models/AccessoriesVendor.js';
import { SmokeVendorModel } from '../models/SmokeVendor.js';
import { SeedVendorModel } from '../models/SeedVendor.js';
import { AeropayUserAccount } from '../models/AeroPayUserAccount.js';
import { createOrAssignUser } from './AeropayUserAccount.js';
import { smsSend } from '../helpers/smsSender.js';
import { ShopSubCategoryModel } from '../models/ShopSubCategoryModel.js';
const ObjectId = Obj.Types.ObjectId;

/**
 *  Customer registration.
 *
 * @returns {Object}
 * @param req
 * @param res
 */

//new api
export const register = async (req, res) => {
	try {
		const { fullName, phone, email, password, shopSubCategory, role, address, verificationType, sendVia, deviceToken } = req.body;
		const vendorUser = await VendorUserModel.findOne({ email });
		if (vendorUser) {
			return apiResponse.ErrorResponse(res, 'Email Already Exists!');
		}
		if (verificationType === 'otp') {
			const code = Math.floor(100000 + Math.random() * 900000);
			const verification = {
				code,
				via: sendVia ? sendVia : 'email'
			};
			const insertVal = {
				fullName,
				phone,
				shopSubCategory,
				email,
				password,
				verification,
				role,
				performingRole: role,
				address
			};

			const user = await new UserModel(insertVal).save();
			const jwtPayload = {
				id: user._id,
				email,
				phone: phone,
				performingRole: user.performingRole
			};
			const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
			user.accessToken = accessToken;
			user.loggedInDevices = [];
			user.loggedInDevices.push({
				fcmToken: deviceToken,
				refreshToken: accessToken,
				status: 'active'
			});
			await user.save();
			const data = {
				_id: user._id,
				fullName,
				phone,
				email,
				shopSubCategory: user.shopSubCategory,
				role: user.role,
				accessToken,
				address,
				status: user.status,
				performingRole: role,
				code
			};
			if (sendVia === 'sms') {
				await smsSend(
					`Your OTP is ${code}. Please use this code to complete your verification. Do not share it with anyone.`,
					'OTP Code for Verification',
					phone
				);
			} else {
				await send('verify-otp.html', email, {
					subject: 'Your OTP Verification Code',
					code,
					user: { firstName: fullName },
					siteName: process.env.SITENAME
				});
			}

			return apiResponse.successResponseWithData(res, 'Your account has been created, please verify your email address and get access.', data);
		} else if (verificationType === 'link') {
			const insertVal = {
				fullName,
				phone,
				email,
				shopSubCategory,
				password,
				role,
				performingRole: role,
				address
			};
			const user = await new UserModel(insertVal).save();
			const jwtPayload = {
				id: user._id,
				email,
				performingRole: user.performingRole
			};
			const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
			user.accessToken = accessToken;
			user.loggedInDevices = [];
			user.loggedInDevices.push({
				fcmToken: deviceToken,
				refreshToken: accessToken,
				status: 'active'
			});
			await user.save();
			const data = {
				_id: user._id,
				fullName,
				phone,
				email,
				shopSubCategory: user.shopSubCategory,
				role: user.role,
				accessToken,
				address,
				status: user.status,
				performingRole: role,
				emailVerifyLink: `${process.env.VENDOR_BASE_URL}/verify-account/${accessToken}`
			};
			await send('verify-email.html', email, {
				subject: 'Verify Email Address',
				emailVerifyLink: url.resolve(process.env.VENDOR_BASE_URL, `/verify-account/${accessToken}`),
				user: { firstName: fullName },
				siteName: process.env.SITENAME
			});
			return apiResponse.successResponseWithData(res, 'Your account has been created, please verify your email address and get access.', data);
		}
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const vendorRegister = async (req, res) => {
	try {
		const { fullName, phone, email, password, businessName, storeType, businessAddress, shopSubCategory, role, verificationType, sendVia } = req.body;
		const vendorUser = await VendorUserModel.findOne({ email });
		if (vendorUser) {
			return apiResponse.ErrorResponse(res, 'Email Already Exists!');
		}
		if (role === 'cannabis' && storeType) {
			return apiResponse.ErrorResponse(res, 'Cannabis Store does not have any store type.');
		}
		const isShopSubCategoryExist = await ShopSubCategoryModel.findOne({ _id: shopSubCategory });

		if (!isShopSubCategoryExist) {
			return apiResponse.ErrorResponse(res, 'Shop Sub Category is not found!');
		}
		if (verificationType === 'otp') {
			const code = Math.floor(100000 + Math.random() * 900000);
			const verification = {
				code,
				via: sendVia ? sendVia : 'email'
			};
			const insertVal = {
				fullName,
				phone,
				storeType,
				shopSubCategory,
				businessName,
				businessAddress,
				email,
				password,
				verification,
				role,
				performingRole: role
			};

			const user = await new UserModel(insertVal).save();
			const jwtPayload = {
				id: user._id,
				email,
				phone: phone,
				performingRole: user.performingRole
			};
			const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
			user.accessToken = accessToken;
			await user.save();
			const data = {
				_id: user._id,
				fullName,
				phone,
				email,
				businessName,
				storeType: user?.storeType,
				businessAddress,
				shopSubCategory: user.shopSubCategory,
				role: user.role,
				accessToken,
				status: user.status,
				performingRole: role,
				code
			};
			if (sendVia === 'sms') {
				await smsSend(
					`Your OTP is ${code}. Please use this code to complete your verification. Do not share it with anyone.`,
					'OTP Code for Verification',
					phone
				);
			} else {
				await send('verify-otp.html', email, {
					subject: 'Your OTP Verification Code',
					code,
					user: { firstName: fullName },
					siteName: process.env.SITENAME
				});
			}

			return apiResponse.successResponseWithData(res, 'Your account has been created, please verify your email address and get access.', data);
		} else if (verificationType === 'link') {
			const insertVal = {
				fullName,
				phone,
				email,
				storeType,
				shopSubCategory,
				businessName,
				businessAddress,
				password,
				role,
				performingRole: role
			};
			const user = await new UserModel(insertVal).save();
			const jwtPayload = {
				id: user._id,
				email,
				performingRole: user.performingRole
			};
			const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
			user.accessToken = accessToken;
			await user.save();
			const data = {
				_id: user._id,
				fullName,
				phone,
				email,
				storeType: user?.storeType,
				businessName,
				businessAddress,
				shopSubCategory: user.shopSubCategory,
				role: user.role,
				accessToken,
				status: user.status,
				performingRole: role,
				emailVerifyLink: `${process.env.VENDOR_BASE_URL}/verify-account/${accessToken}`
			};
			await send('verify-email.html', email, {
				subject: 'Verify Email Address',
				emailVerifyLink: url.resolve(process.env.VENDOR_BASE_URL, `/verify-account/${accessToken}`),
				user: { firstName: fullName },
				siteName: process.env.SITENAME
			});
			return apiResponse.successResponseWithData(res, 'Your account has been created, please verify your email address and get access.', data);
		}
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const verifyOtp = async (req, res) => {
	try {
		const { code } = req.body;
		if (!code) {
			return apiResponse.ErrorResponse(res, 'Code is required!');
		}

		const user = await UserModel.findOneAndUpdate(
			{
				'email': req?.user?.email,
				'verification.code': code,
				'verification.status': 'active'
			},
			{ $set: { 'verification.status': 'inactive', 'status': 'email_verified', 'accessToken': null } },
			{ new: true }
		);
		if (!user) {
			return apiResponse.ErrorResponse(res, 'This OTP is incorrect');
		}

		const userData = {
			id: user._id,
			email: user.email,
			fullName: user.fullName,
			phone: user.phone,
			dob: user.dob,
			role: user.role,
			address: user.address,
			performingRole: user.performingRole,
			status: user.status
		};
		//Prepare JWT token for authentication
		const jwtPayload = userData;
		const jwtData = {
			expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
		};
		const secret = process.env.JWT_SECRET;
		//Generated JWT token with Payload and secret.
		const refreshToken = jwt.sign(jwtPayload, secret, jwtData);

		const deviceTokens = user.loggedInDevices;
		const loggedInDevices = {
			refreshToken: refreshToken,
			status: 'active'
		};

		deviceTokens.push(loggedInDevices);

		await UserModel.updateOne(
			{
				_id: user._id
			},
			{
				$set: { loggedInDevices: deviceTokens }
			}
		);

		return apiResponse.successResponseWithData(res, 'OTP has been verified successfully.', { refreshToken });
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};

export const verifyToken = async (req, res) => {
	try {
		const user = await UserModel.findOne({ accessToken: req.params.token });

		if (!user) {
			return apiResponse.ErrorResponse(res, 'This verification link is incorrect');
		}
		jwt.verify(req.params.token, process.env.JWT_SECRET, async (err, user) => {
			if (err?.name === 'TokenExpiredError') {
				return apiResponse.unauthorizedResponse(res, 'The verification link is expired');
			}
			if (err) {
				return apiResponse.ErrorResponse(res, 'This verification link is incorrect');
			}
			await UserModel.findOneAndUpdate(
				{ accessToken: req.params.token },
				{
					$set: {
						'status': 'email_verified',
						'accessToken': null,
						'termsAndCondition.generalTermsOfService': true,
						'termsAndCondition.marketPlaceOfService': true
					}
				},
				{ new: true }
			);
			const userData = {
				id: user.id,
				vendorId: user.vendorId ? user.vendorId : user._id,
				email: user.email,
				fullName: user.fullName,
				phone: user.phone,
				dob: user.dob,
				role: user.role,
				address: user.address,
				performingRole: user.performingRole,
				status: user.status
			};
			// temporary write this code for client request
			const userInfo = await UserModel.findOneAndUpdate(
				{ _id: user.id, role: { $in: ['cannabis', 'brand', 'accessories', 'seeds'] } },
				{ $set: { status: 'approved' } },
				{ new: true }
			);
			//Prepare JWT token for authentication
			const jwtPayload = userData;
			const jwtData = {
				expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
			};
			const secret = process.env.JWT_SECRET;
			//Generated JWT token with Payload and secret.
			const refreshToken = jwt.sign(jwtPayload, secret, jwtData);

			const deviceTokens = userInfo?.loggedInDevices;

			const loggedInDevices = {
				refreshToken: refreshToken,
				status: 'active'
			};

			deviceTokens.push(loggedInDevices);

			await UserModel.updateOne(
				{
					_id: user._id
				},
				{
					$set: { loggedInDevices: deviceTokens }
				}
			);
			// return apiResponse.successResponseWithData(res, 'Token verified success', { refreshToken });
			return apiResponse.successResponseWithData(res, 'Token has been verified successfully');
		});
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};

export const cannabisPortalRegister = async (req, res) => {
	try {
		const { businessName, businessAddress, dob, contactPerson, businessPhone, licenseNumber, taxIdNumber, shopHour, deliveryHour, website } =
			req.body;
		if (!shopHour) {
			return apiResponse.ErrorResponse(res, 'Shop hour is required.');
		}
		const operationalHours = [
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		];
		const deliveryTime = [
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: false
			},
			{
				isDeliveryOpen: false
			}
		];
		const insertVal = {
			vendorId: req?.user?.id,
			licenseNumber,
			taxIdNumber,
			businessName,
			dob,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours: operationalHours,
			deliveryHours: deliveryTime,
			websiteUrl: website
		};

		const user = await new CannabisVendorModel(insertVal).save();
		await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.id) }, { status: 'document_submitted' });

		return apiResponse.successResponseWithData(res, 'Cannabis vendor information submitted successfully', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const login = (req, res) => {
	const { email, password, deviceToken } = req.body;
	try {
		UserModel.findOne({ email: email, status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] } }).then(async (user) => {
			if (user && user.status === 'pending') {
				const jwtPayload = {
					id: user._id,
					email: user.email,
					performingRole: user.performingRole
				};

				const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
				user.accessToken = accessToken;
				user.save();
				return apiResponse.conditionSuccessResponseWithData(res, 'Your email is not verified, please verify.', {
					status: user.status,
					accessToken
				});
			}
			if (user) {
				//Compare given password with db's hash.
				return user.comparePassword(password, async (error, same) => {
					if (same) {
						if (
							user.performingRole === 'customer' &&
							(user.status === 'active' || user.status === 'approved' || user.status === 'email_verified' || user.status === 'document_submitted')
						) {
							const userData = {
								id: user._id,
								email: user.email,
								fullName: user.fullName,
								phone: user.phone,
								dob: user.dob,
								role: user.role,
								address: user.address,
								performingRole: user.performingRole,
								status: user.status,
								isChangePasswordRequired: user.isChangePasswordRequired
							};
							//Prepare JWT token for authentication
							const jwtPayload = userData;
							const jwtData = {
								expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
							};
							const secret = process.env.JWT_SECRET;
							//Generated JWT token with Payload and secret.
							userData.refreshToken = jwt.sign(jwtPayload, secret, jwtData);
							user.lastLoginTime = new Date();
							const isDeviceAlreadyLoggedIn = user.loggedInDevices.some(
								(device) => device.fcmToken === deviceToken && device.refreshToken === userData.refreshToken
							);

							if (!isDeviceAlreadyLoggedIn) {
								user.loggedInDevices.push({
									fcmToken: deviceToken,
									refreshToken: userData.refreshToken,
									status: 'active'
								});
							}
							await user.save();
							return apiResponse.successResponseWithData(res, 'Login Successful!', userData);
						} else if (
							(user.performingRole === 'cannabis' ||
								user.performingRole === 'brand' ||
								user.performingRole === 'accessories' ||
								user.performingRole === 'seeds' ||
								user.performingRole === 'smoke') &&
							(user.status === 'active' || user.status === 'approved')
						) {
							const userData = {
								id: user._id,
								vendorId: user.vendorId ? user.vendorId : user._id,
								email: user.email,
								fullName: user.fullName,
								phone: user.phone,
								role: user.role,
								performingRole: user.performingRole,
								status: user.status,
								isChangePasswordRequired: user.isChangePasswordRequired
							};
							//Prepare JWT token for authentication
							const jwtPayload = userData;
							const jwtData = {
								expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
							};
							const secret = process.env.JWT_SECRET;
							//Generated JWT token with Payload and secret.
							userData.refreshToken = jwt.sign(jwtPayload, secret, jwtData);
							user.lastLoginTime = new Date();
							const isDeviceAlreadyLoggedIn = user.loggedInDevices.some(
								(device) => device.fcmToken === deviceToken && device.refreshToken === userData.refreshToken
							);

							if (!isDeviceAlreadyLoggedIn) {
								user.loggedInDevices.push({
									fcmToken: deviceToken,
									refreshToken: userData.refreshToken,
									status: 'active'
								});
							}
							await user.save();
							return apiResponse.successResponseWithData(res, 'Login Successful!', userData);
						} else if (
							user.performingRole === 'driver' &&
							(user.status === 'active' || user.status === 'approved' || user.status === 'email_verified' || user.status === 'document_submitted')
						) {
							const userData = {
								id: user._id,
								email: user.email,
								fullName: user.fullName,
								phone: user.phone,
								dob: user.dob,
								role: user.role,
								address: user.address,
								performingRole: user.performingRole,
								status: user.status,
								isChangePasswordRequired: user.isChangePasswordRequired
							};
							//Prepare JWT token for authentication
							const jwtPayload = userData;
							const jwtData = {
								expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
							};
							const secret = process.env.JWT_SECRET;
							//Generated JWT token with Payload and secret.
							userData.refreshToken = jwt.sign(jwtPayload, secret, jwtData);
							user.lastLoginTime = new Date();

							const isDeviceAlreadyLoggedIn = user.loggedInDevices.some(
								(device) => device.fcmToken === deviceToken && device.refreshToken === userData.refreshToken
							);

							if (!isDeviceAlreadyLoggedIn) {
								user.loggedInDevices.push({
									fcmToken: deviceToken,
									refreshToken: userData.refreshToken,
									status: 'active'
								});
							}

							await user.save();
							return apiResponse.successResponseWithData(res, 'Login Successful!', userData);
						} else if (user.performingRole === 'admin' && user.status === 'active') {
							const userData = {
								id: user._id,
								email: user.email,
								fullName: user.fullName,
								phone: user.phone,
								dob: user.dob,
								role: user.role,
								address: user.address,
								performingRole: user.performingRole,
								status: user.status
							};
							//Prepare JWT token for authentication
							const jwtPayload = userData;
							const jwtData = {
								expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
							};
							const secret = process.env.JWT_SECRET;
							//Generated JWT token with Payload and secret.
							userData.refreshToken = jwt.sign(jwtPayload, secret, jwtData);
							user.lastLoginTime = new Date();
							const isDeviceAlreadyLoggedIn = user.loggedInDevices.some(
								(device) => device.fcmToken === deviceToken && device?.refreshToken === userData.refreshToken
							);

							if (!isDeviceAlreadyLoggedIn) {
								user.loggedInDevices.push({
									fcmToken: deviceToken,
									refreshToken: userData.refreshToken,
									status: 'active'
								});
							}
							await user.save();
							return apiResponse.successResponseWithData(res, 'Login Successful!', userData);
						} else {
							if (user?.status === 'deleted') {
								return apiResponse.unauthorizedResponse(res, 'The email or password is incorrect.');
							}
							return apiResponse.unauthorizedResponse(res, 'Account is not active. Please contact admin.');
						}
					} else {
						return apiResponse.unauthorizedResponse(res, 'The email or password is incorrect.');
					}
				});
			} else {
				VendorUserModel.findOne({ email: email }).then((vendor) => {
					if (vendor && vendor.status === 'pending') {
						return apiResponse.ErrorResponse(res, 'Your email is not verified, please verify');
					}
					if (vendor) {
						//Compare given password with db's hash.
						return vendor.comparePassword(password, (error, same) => {
							if (same) {
								if (vendor.role === 'vendoruser' && vendor.status === 'active') {
									const userData = {
										id: vendor._id,
										firstName: vendor.firstName,
										lastName: vendor.lastName,
										vendorId: vendor.vendorId,
										subRoleId: vendor.subRoleId,
										email: vendor.email,
										role: vendor.role
									};
									//Prepare JWT token for authentication
									const jwtPayload = userData;
									const jwtData = {
										expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
									};
									const secret = process.env.JWT_SECRET;
									//Generated JWT token with Payload and secret.
									userData.token = jwt.sign(jwtPayload, secret, jwtData);
									return apiResponse.successResponseWithData(res, 'Login Successful!', userData);
								} else {
									return apiResponse.unauthorizedResponse(res, 'Account is not active. Please contact admin.');
								}
							} else {
								return apiResponse.unauthorizedResponse(res, 'The email or password is incorrect.');
							}
						});
					} else {
						return apiResponse.unauthorizedResponse(res, 'The email or password is incorrect.');
					}
				});
				// return apiResponse.unauthorizedResponse(res, 'The email or password is incorrect.');
			}
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err.message);
	}
};
export const logout = async (req, res) => {
	try {
		const authHeader = req?.headers?.authorization;
		const token = authHeader.split(' ')[1];
		const user = await UserModel.findOne({ _id: req.user.id });
		if (!user) {
			return apiResponse.notFoundResponse(res, 'User not found');
		}
		user.loggedInDevices = user.loggedInDevices.filter((device) => device?.refreshToken !== token);
		await user.save();
		return apiResponse.successResponse(res, 'Logout Success');
	} catch (error) {
		logger.error(error);
		return apiResponse.ErrorResponse(res, error);
	}
};
export const forgotPassword = async (req, res) => {
	const { email, type, sendVia } = req.body;
	try {
		if (!email) {
			return apiResponse.ErrorResponse(res, 'Email is required!');
		}
		const user = await UserModel.findOne({
			email
		});
		if (!user) {
			return apiResponse.notFoundResponse(res, 'User not found');
		}
		if (!type || type === 'otp') {
			const jwtPayload = { email, email, performingRole: user?.performingRole, phone: user?.phone };
			const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
			// const passwordResetToken = Helper.randomString(48);
			const code = Math.floor(100000 + Math.random() * 900000);
			const verification = {
				code,
				status: 'active',
				via: sendVia ? sendVia : 'email',
				expiredAt: +new Date() + 5 * 60 * 60 * 1000
			};
			const loggedInDevices = [
				{
					refreshToken: accessToken,
					status: 'active'
				}
			];
			await UserModel.updateOne(
				{
					_id: user._id
				},
				{
					$set: { verification, accessToken, loggedInDevices }
				}
			);
			if (sendVia === 'sms') {
				await smsSend(
					`Your OTP is ${code}. Please use this code to complete your verification. Do not share it with anyone.`,
					'OTP Code for Verification',
					user?.phone
				);
			} else {
				// send otp
				await send('verify-otp.html', email, {
					subject: 'Your OTP Verification Code',
					code,
					user
				});
			}
			return apiResponse.successResponseWithData(res, 'Please check your email. Your forgot password email has been sent.', {
				accessToken,
				code
			});
		} else if (type === 'link') {
			const jwtPayload = { email, performingRole: user?.performingRole };
			const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });
			const loggedInDevices = [
				{
					refreshToken: accessToken,
					status: 'active'
				}
			];
			await UserModel.updateOne(
				{
					_id: user._id
				},
				{
					$set: { accessToken, loggedInDevices }
				}
			);
			if (user.performingRole === 'admin') {
				//new email credential
				await send('forgot-password.html', email, {
					user,
					subject: 'Forgot password',
					passwordResetLink: url.resolve(process.env.ADMIN_BASE_URL, `/reset-password?token=${accessToken}`)
				});
			} else {
				//new email credential
				await send('forgot-password.html', email, {
					user,
					subject: 'Forgot password',
					passwordResetLink: url.resolve(process.env.VENDOR_BASE_URL, `/reset-password?token=${accessToken}`)
				});
			}
			return apiResponse.successResponseWithData(res, 'Please check your email. Your forgot password email has been sent.', {
				accessToken,
				passwordResetLink: `${process.env.VENDOR_BASE_URL}/reset-password?token=${accessToken}`
			});
		} else {
			return apiResponse.notFoundResponse(res, 'Wrong type found');
		}
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const resetPassword = async (req, res) => {
	try {
		const { password } = req.body;

		const user = await UserModel.findOne({
			email: req.user.email
		});

		if (!user) {
			return apiResponse.ErrorResponse(res, 'Email is invalid');
		}
		user.password = password;
		user.accessToken = null;
		if (user.isChangePasswordRequired) {
			user.isChangePasswordRequired = false;
		}
		await user.save();

		return apiResponse.successResponseWithData(res, 'Password Reset Success', 'Your password reset has been success, please login.');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const changePassword = async (req, res) => {
	try {
		const { oldPassword, newPassword } = req.body;

		const user = await UserModel.findOne({
			email: req.user.email,
			status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] }
		});

		if (!user) {
			return apiResponse.ErrorResponse(res, 'Invalid Email');
		}
		const oldPassIsValid = await bcrypt.compareSync(oldPassword, user.password); // check old password

		if (!oldPassIsValid) {
			return apiResponse.ErrorResponse(res, 'Old password is invalid!');
		}
		user.password = newPassword;
		if (user.isChangePasswordRequired) {
			user.isChangePasswordRequired = false;
		}
		await user.save();

		return apiResponse.successResponseWithData(res, 'Password Reset Success', 'Your password reset has been success, please login.');
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};

export const resendOtp = async (req, res) => {
	try {
		// const file = req.file;
		// const role = 'customer';
		const { sendVia } = req.body;
		const jwtPayload = {
			id: req.user.id,
			email: req.user.email,
			phone: req?.user?.phone,
			performingRole: req?.user.performingRole
		};

		const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });

		const code = Math.floor(100000 + Math.random() * 900000);
		const verification = {
			code,
			status: 'active',
			via: sendVia ? sendVia : 'email',
			expiredAt: +new Date() + 5 * 60 * 60 * 1000
		};
		const loggedInDevices = [
			{
				refreshToken: accessToken,
				status: 'active'
			}
		];

		const update = await UserModel.updateOne(
			{
				email: req.user.email
			},
			{
				$set: { verification, accessToken, loggedInDevices }
			}
		);
		// send otp
		if (sendVia === 'sms') {
			await smsSend(
				`Your OTP is ${code}. Please use this code to complete your verification. Do not share it with anyone.`,
				'OTP Code for Verification',
				req.user.phone
			);
		} else {
			await send('verify-otp.html', req.user.email, {
				subject: 'Your OTP Verification Code',
				code,
				user: { firstName: req.user.fullName },
				siteName: process.env.SITENAME
			});
		}
		return apiResponse.successResponseWithData(res, 'OTP has sent successfully, please check your email.', {
			accessToken,
			code
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const resendLink = async (req, res) => {
	try {
		const { email } = req.body;
		const user = await UserModel.findOne({ email });
		if (!user) {
			return apiResponse.ErrorResponse(res, 'Email address is invalid');
		} else if (user?.status !== 'pending') {
			return apiResponse.ErrorResponse(res, 'Your account has already been verified. Please log in to continue.');
		}
		const jwtPayload = {
			id: user._id,
			email: user.email,
			performingRole: user.performingRole
		};

		const accessToken = await jwt.sign(jwtPayload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_TIMEOUT_DURATION });

		const update = await UserModel.updateOne(
			{
				email: user.email
			},
			{
				$set: { accessToken }
			}
		);
		await send('verify-email.html', user.email, {
			subject: 'Verify Email Address',
			emailVerifyLink: url.resolve(process.env.VENDOR_BASE_URL, `/verify-account/${accessToken}`),
			user: { firstName: user.fullName },
			siteName: process.env.SITENAME
		});
		return apiResponse.successResponseWithData(res, 'Email Verification Link has resent successfully, please check your email.', {
			emailVerifyLink: `${process.env.VENDOR_BASE_URL}/verify-account/${accessToken}`
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const brandPortalRegister = async (req, res) => {
	try {
		const { businessName, businessAddress, contactPerson, dob, businessPhone, licenseNumber, taxIdNumber, website } = req.body;

		const insertVal = {
			vendorId: req?.user?.id,
			licenseNumber,
			taxIdNumber,
			dob,
			businessName,
			businessAddress,
			contactPerson,
			businessPhone,
			websiteUrl: website
		};

		const user = await new BrandsVendorModel(insertVal).save();
		await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.id) }, { status: 'document_submitted' });

		return apiResponse.successResponseWithData(res, 'Brands vendor information submitted successfully', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const customerRegister = async (req, res) => {
	try {
		const { payment, preferredDeliverInstruction, marijuanaCardNumber, profilePic, documentFront, documentBack } = req.body;
		let paymentId;
		if (payment) {
			payment.userId = new ObjectId(req?.user?.id);
			paymentId = await new PaymentMethodModel(payment).save();
		}
		const insertVal = {
			payment: paymentId ? paymentId : null,
			customer: req?.user?.id,
			preferredDeliverInstruction,
			marijuanaCardNumber,
			profilePic,
			documentFront,
			documentBack,
			dob: req?.dob,
			documentType: req?.documentType ? req?.documentType : 'Unknown',
			verifiedDocumentNumber: req?.governmentIssuedId?.documentNumber[0]?.value ? req?.governmentIssuedId.documentNumber[0].value : 'test-123232',
			governmentIssuedId: req?.governmentIssuedId
		};
		const user = await new CustomerModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Customer information submitted successfully', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const driverRegister = async (req, res) => {
	try {
		const {
			payment,
			drivingLicenseNumber,
			licensePlateNumber,
			proofOfInsurance,
			proofOfVehicle,
			dob,
			vehicleManufacturer,
			backgroundCheckAuthorization,
			governmentIssuedLicenseId,
			vehicleModel,
			vehicleColor,
			vin,
			vehicleRegistration
		} = req.body;
		let paymentId;
		if (payment) {
			payment.userId = new ObjectId(req?.user?.id);
			paymentId = await new PaymentMethodModel(payment).save();
		}

		const insertVal = {
			payment: paymentId ? paymentId : null,
			driver: req?.user?.id,
			drivingLicenseNumber,
			licensePlateNumber,
			dob,
			proofOfInsurance,
			proofOfVehicle,
			backgroundCheckAuthorization,
			governmentIssuedLicenseId,
			vehicleManufacturer,
			vehicleModel,
			vehicleColor,
			vin,
			vehicleRegistration
		};
		const driver = await new DriverModel(insertVal).save();
		await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.id) }, { driverStatus: 'inactive', status: 'document_submitted' });

		return apiResponse.successResponseWithData(res, 'Driver information submitted successfully', driver);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const accessoriesPortalRegister = async (req, res) => {
	try {
		const {
			businessName,
			businessAddress,
			dob,
			contactPerson,
			businessPhone,
			licenseNumber,
			taxIdNumber,
			shopHour,
			deliveryHour,
			// shippingInfo,
			website
		} = req.body;
		if (!shopHour) {
			return apiResponse.ErrorResponse(res, 'Shop hour is required.');
		}
		const operationalHours = [
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		];
		const deliveryTime = [
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHour?.from,
				to: deliveryHour?.to
			},
			{
				isDeliveryOpen: false
			},
			{
				isDeliveryOpen: false
			}
		];
		const insertVal = {
			vendorId: req?.user?.id,
			licenseNumber,
			taxIdNumber,
			dob,
			businessName,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours: operationalHours,
			deliveryHours: deliveryTime,
			// shippingInfo,
			websiteUrl: website
		};

		const user = await new AccessoriesVendorModel(insertVal).save();
		await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.id) }, { status: 'document_submitted' });

		return apiResponse.successResponseWithData(res, 'Accessories vendor information submitted successfully', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const smokePortalRegister = async (req, res) => {
	try {
		const {
			businessName,
			businessAddress,
			contactPerson,
			businessPhone,
			licenseNumber,
			taxIdNumber,
			shopHour,
			deliveryHours,
			// shippingInfo,
			website
		} = req.body;
		const operationalHours = [
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: true,
				from: shopHour.from,
				to: shopHour.to
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		];
		const deliveryTime = [
			{
				isDeliveryOpen: true,
				from: deliveryHours.from,
				to: deliveryHours.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHours.from,
				to: deliveryHours.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHours.from,
				to: deliveryHours.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHours.from,
				to: deliveryHours.to
			},
			{
				isDeliveryOpen: true,
				from: deliveryHours.from,
				to: deliveryHours.to
			},
			{
				isDeliveryOpen: false
			},
			{
				isDeliveryOpen: false
			}
		];
		const insertVal = {
			vendorId: req?.user?.id,
			licenseNumber,
			taxIdNumber,
			businessName,
			businessAddress,
			contactPerson,
			businessPhone,
			operationalHours: operationalHours,
			deliveryHours: deliveryTime,
			// shippingInfo,
			websiteUrl: website
		};

		const user = await new SmokeVendorModel(insertVal).save();
		await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.id) }, { status: 'document_submitted' });

		return apiResponse.successResponseWithData(res, 'Smoke vendor information submitted successfully', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const seedPortalRegister = async (req, res) => {
	try {
		const { businessName, businessAddress, contactPerson, businessPhone, licenseNumber, taxIdNumber, dob, shopHour, website } = req.body;
		if (!shopHour) {
			return apiResponse.ErrorResponse(res, 'Shop hour is required.');
		}
		const operationalHours = [
			{
				isShopOpen: true,
				from: shopHour?.from,
				to: shopHour?.to
			},
			{
				isShopOpen: true,
				from: shopHour?.from,
				to: shopHour?.to
			},
			{
				isShopOpen: true,
				from: shopHour?.from,
				to: shopHour?.to
			},
			{
				isShopOpen: true,
				from: shopHour?.from,
				to: shopHour?.to
			},
			{
				isShopOpen: true,
				from: shopHour?.from,
				to: shopHour?.to
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		];

		const insertVal = {
			vendorId: req?.user?.id,
			licenseNumber,
			taxIdNumber,
			businessName,
			businessAddress,
			contactPerson,
			businessPhone,
			dob,
			operationalHours: operationalHours,
			// shippingInfo,
			websiteUrl: website
		};

		const user = await new SeedVendorModel(insertVal).save();
		await UserModel.findOneAndUpdate({ _id: new ObjectId(req?.user?.id) }, { status: 'document_submitted' });

		return apiResponse.successResponseWithData(res, 'Smoke vendor information submitted successfully', user);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const demoOtpSend = async (req, res) => {
	try {
		const code = Math.floor(100000 + Math.random() * 900000);

		await smsSend(
			`Your OTP is ${code}. Please use this code to complete your verification. Do not share it with anyone.`,
			'OTP Code for Verification',
			req.user.phone
		);

		return apiResponse.successResponseWithData(res, 'OTP has sent successfully, please check your phone.', {
			phone: req.user.phone,
			code
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const stepManage = async (req, res) => {
	try {
		const { step, status } = req.body;
		let user = null;
		if (status === 'active') {
			user = await UserModel.findOne({ _id: req?.user?.id });
			const userData = {
				id: user?._id,
				vendorId: user?._id,
				email: user?.email,
				fullName: user?.fullName,
				phone: user?.phone,
				role: user?.role,
				performingRole: user?.performingRole,
				status: 'active'
			};
			//Prepare JWT token for authentication
			const jwtPayload = userData;
			const jwtData = {
				expiresIn: process.env.JWT_REFRESH_TOKEN_TIMEOUT_DURATION
			};
			const secret = process.env.JWT_SECRET;
			//Generated JWT token with Payload and secret.
			const refreshToken = jwt.sign(jwtPayload, secret, jwtData);

			user = await UserModel.findOneAndUpdate(
				{ _id: req?.user?.id },
				{
					$set: { step: step, status: 'active' },
					$push: {
						loggedInDevices: {
							refreshToken: refreshToken,
							status: 'active'
						}
					}
				},
				{ new: true }
			).select({
				step: 1,
				status: 1
			});
			user = {
				step: user?.step,
				status: user?.status,
				refreshToken
			};
		} else {
			user = await UserModel.findOneAndUpdate({ _id: req?.user?.id }, { $set: { step: step } }, { new: true }).select({ step: 1, status: 1 });
		}
		return apiResponse.successResponseWithData(res, 'Step Update successfully', user);
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};
export const termsAndCondition = async (req, res) => {
	try {
		const { generalTermsOfService, marketPlaceOfService, isOrderViaDroppzPlatform, isViaDeliveryOwnPlatform, isViaDeliveryDroppzPlatform } = req.body;
		if (!generalTermsOfService) {
			return apiResponse.ErrorResponse(res, 'General Term of Service is required.');
		}
		if (!marketPlaceOfService) {
			return apiResponse.ErrorResponse(res, 'Marketplace of Service is required.');
		}
		const termsAndCondition = {
			generalTermsOfService,
			marketPlaceOfService,
			isOrderViaDroppzPlatform,
			isViaDeliveryOwnPlatform,
			isViaDeliveryDroppzPlatform
		};
		await UserModel.findOneAndUpdate({ _id: req?.user?.id }, { $set: { termsAndCondition } }, { new: true });

		return apiResponse.successResponseWithData(res, 'Update successfully');
	} catch (err) {
		return apiResponse.ErrorResponse(res, err);
	}
};
