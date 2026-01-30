import jwt from 'jsonwebtoken';
import * as dotenv from 'dotenv';
dotenv.config();
const secret = process.env.JWT_SECRET;
import * as apiResponse from '../helpers/apiResponse.js';
import { UserModel } from '../models/UserModel.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
export const authenticate = (roles = []) => {
	if (typeof roles === 'string') {
		roles = [roles];
	}

	return (req, res, next) => {
		const authHeader = req.headers.authorization;
		if (authHeader) {
			const token = authHeader.split(' ')[1];
			// const isAllowed = false;

			return jwt.verify(token, secret, async (err, user) => {
				const timeZone = req.header('timezone') || 'UTC';
				req.timeZone = timeZone;
				if (err) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}
				const device = await UserModel.findOne({ 'loggedInDevices.refreshToken': token, 'loggedInDevices.status': 'active' });
				if (!device) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}
				// const found = roles.some((r) => user.role.includes(r));

				if (roles.length && !roles.includes(user.performingRole)) {
					return apiResponse.unauthorizedResponse(res, 'You are not authorized to use this api.', true);
				}
				const userInfo = await UserModel.findOne({ email: user.email, status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] } });
				if (!userInfo) {
					return apiResponse.unauthorizedResponse(res, 'Unknown User.', true);
				}
				if (userInfo.status !== 'active') {
					return apiResponse.unauthorizedResponse(res, 'You are not active user to use this api.', true);
				}
				req.user = user;
				next();
			});
		} else {
			return apiResponse.unauthorizedResponse(res, 'You are not authorized.', true);
		}
	};
};

export const authenticateForEmailVerifyAndDocument = (roles = []) => {
	if (typeof roles === 'string') {
		roles = [roles];
	}

	return (req, res, next) => {
		const authHeader = req.headers.authorization;
		if (authHeader) {
			const token = authHeader.split(' ')[1];
			// const isAllowed = false;

			return jwt.verify(token, secret, async (err, user) => {
				if (err) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}
				// const found = roles.some((r) => user.role.includes(r));
				const device = await UserModel.findOne({ 'loggedInDevices.refreshToken': token, 'loggedInDevices.status': 'active' });
				if (!device) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}

				if (roles.length && !roles.includes(user.performingRole)) {
					return apiResponse.unauthorizedResponse(res, 'You are not authorized to use this api.', true);
				}
				const userInfo = await UserModel.findOne({ email: user.email, status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] } });
				if (!userInfo) {
					return apiResponse.unauthorizedResponse(res, 'Unknown User.', true);
				}
				if (
					userInfo.status !== 'email_verified' &&
					userInfo.status !== 'approved' &&
					userInfo.status !== 'document_submitted' &&
					userInfo.status !== 'active'
				) {
					return apiResponse.unauthorizedResponse(res, 'You are not active user', true);
				}
				req.user = user;
				next();
			});
		} else {
			return apiResponse.unauthorizedResponse(res, 'You are not authorized.', true);
		}
	};
};

export const authenticateForApprovedUser = (roles = []) => {
	if (typeof roles === 'string') {
		roles = [roles];
	}

	return (req, res, next) => {
		const authHeader = req.headers.authorization;
		if (authHeader) {
			const token = authHeader.split(' ')[1];
			// const isAllowed = false;

			return jwt.verify(token, secret, async (err, user) => {
				if (err) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}
				// const found = roles.some((r) => user.role.includes(r));
				const device = await UserModel.findOne({ 'loggedInDevices.refreshToken': token, 'loggedInDevices.status': 'active' });
				if (!device) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}

				if (roles.length && !roles.includes(user.performingRole)) {
					return apiResponse.unauthorizedResponse(res, 'You are not authorized to use this api.', true);
				}
				const userInfo = await UserModel.findOne({ email: user.email, status: { $nin: ['deleted', 'rejected', 'banned', 'inactive'] } });
				if (!userInfo) {
					return apiResponse.unauthorizedResponse(res, 'Unknown User.', true);
				}
				if (userInfo.status !== 'approved' && userInfo.status !== 'active') {
					return apiResponse.unauthorizedResponse(res, 'You are not active user', true);
				}
				req.user = user;
				next();
			});
		} else {
			return apiResponse.unauthorizedResponse(res, 'You are not authorized.', true);
		}
	};
};

export const accessToken = (req, res, next) => {
	try {
		const authHeader = req.headers.authorization;
		if (authHeader) {
			const token = authHeader.split(' ')[1];
			// const isAllowed = false;
			return jwt.verify(token, secret, async (err, user) => {
				if (err) {
					return apiResponse.unauthorizedResponse(res, 'Your token is invalid. Please make sure you have a valid auth token.', true);
				}

				const userFind = await UserModel.findOne({ email: user?.email, accessToken: token });
				if (!userFind) {
					return apiResponse.unauthorizedResponse(res, 'Invalid Token!', true);
				}

				req.user = user;
				next();
			});
		} else {
			return apiResponse.unauthorizedResponse(res, 'You are not authorized.', true);
		}
	} catch (err) {
		return apiResponse.unauthorizedResponse(err, 'You are not authorized.', true);
	}
};
export const lowercaseEmailMiddleware = (req, res, next) => {
	if (req?.body?.email) {
		req.body.email = req.body.email.toLowerCase();
	}
	next();
};
