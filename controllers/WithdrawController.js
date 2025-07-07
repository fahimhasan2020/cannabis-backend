// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { PaymentMethodModel } from '../models/PaymentMethodModel.js';
import Obj from 'mongoose';
import { UserModel } from '../models/UserModel.js';
import { WithdrawModel } from '../models/WithdrawModel.js';
const ObjectId = Obj.Types.ObjectId;
export const withdrawRequest = async (req, res) => {
	try {
		const { amount, paymentMethod } = req.body;
		const user = await UserModel.findOneAndUpdate(
			{
				_id: new ObjectId(req?.user?.id),
				balance: { $gte: amount, $ne: 0 },
				status: 'active'
			},
			{ $inc: { balance: -amount } }
		);

		if (!user) {
			return apiResponse.ErrorResponse(res, 'Insufficient Balance');
		}
		const insertVal = {
			withdrawAmount: amount,
			userId: req?.user?.id,
			paymentMethod
		};
		const withdraw = await new WithdrawModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Withdraw Request Sent Successfully', withdraw);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const withdrawHistory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const withdraws = await WithdrawModel.aggregate([
			{
				$match: {
					userId: new ObjectId(req.user.id)
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					withdraw: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Withdraw history get successfully', {
			withdraws: withdraws[0]?.withdraw,
			totalDoc: withdraws[0]?.totalCount[0]?.count ? withdraws[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const withdrawRequestListforDriver = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const withdraws = await WithdrawModel.aggregate([
			{
				$lookup: {
					from: 'users',
					localField: 'id',
					foreignField: 'userId',
					let: {
						userId: '$userId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$userId'] }, { $in: ['driver', '$role'] }] }
							}
						}
					],
					as: 'user'
				}
			},
			{ $unwind: '$user' },
			{
				$addFields: {
					createdAt: {
						$dateToString: {
							date: '$createdAt',
							format: '%Y-%m-%d'
						}
					}
				}
			},
			{
				$match: {
					$or: [
						{ 'user.fullName': { $regex: keyword, $options: 'i' } },
						{ 'user.email': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],
					status: 'processing'
				}
			},
			{
				$project: {
					'userId': 0,
					'user.verification': 0,
					'user.password': 0,
					'user.driverStatus': 0
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					withdraw: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Withdraw history get successfully', {
			withdraws: withdraws[0]?.withdraw,
			totalDoc: withdraws[0]?.totalCount[0]?.count ? withdraws[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const withdrawCancelledListforDriver = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const withdraws = await WithdrawModel.aggregate([
			{
				$lookup: {
					from: 'users',
					localField: 'id',
					foreignField: 'userId',
					let: {
						userId: '$userId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$userId'] }, { $eq: ['$role', 'driver'] }] }
							}
						}
					],
					as: 'user'
				}
			},
			{ $unwind: '$user' },
			{
				$addFields: {
					createdAt: {
						$dateToString: {
							date: '$createdAt',
							format: '%Y-%m-%d'
						}
					}
				}
			},
			{
				$match: {
					$or: [
						{ 'paymentMethod.name': { $regex: keyword, $options: 'i' } },
						{ 'paymentMethod.accountNumber': { $regex: keyword, $options: 'i' } },
						{ withdrawAmount: { $regex: keyword, $options: 'i' } },
						{ createdAt: { $regex: keyword, $options: 'i' } }
					],
					status: 'cancelled'
				}
			},
			{
				$project: {
					'userId': 0,
					'user.verification': 0,
					'user.password': 0,
					'user.driverStatus': 0
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					withdraw: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Withdraw history get successfully', {
			withdraws: withdraws[0]?.withdraw,
			totalDoc: withdraws[0]?.totalCount[0]?.count ? withdraws[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const withdrawCompletedListforDriver = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const withdraws = await WithdrawModel.aggregate([
			{
				$lookup: {
					from: 'users',
					localField: 'id',
					foreignField: 'userId',
					let: {
						userId: '$userId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$userId'] }, { $eq: ['$role', 'driver'] }] }
							}
						}
					],
					as: 'user'
				}
			},
			{ $unwind: '$user' },
			{
				$addFields: {
					createdAt: {
						$dateToString: {
							date: '$createdAt',
							format: '%Y-%m-%d'
						}
					}
				}
			},
			{
				$match: {
					$or: [
						{ 'paymentMethod.name': { $regex: keyword, $options: 'i' } },
						{ 'paymentMethod.accountNumber': { $regex: keyword, $options: 'i' } },
						{ withdrawAmount: { $regex: keyword, $options: 'i' } },
						{ createdAt: { $regex: keyword, $options: 'i' } }
					],
					status: 'completed'
				}
			},
			{
				$project: {
					'userId': 0,
					'user.verification': 0,
					'user.password': 0,
					'user.driverStatus': 0
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					withdraw: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Withdraw history get successfully', {
			withdraws: withdraws[0]?.withdraw,
			totalDoc: withdraws[0]?.totalCount[0]?.count ? withdraws[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const withdrawDetails = async (req, res) => {
	try {
		const { id } = req.params;

		const withdraw = await WithdrawModel.findOne({ _id: id });
		if (!withdraw) {
			return apiResponse.notFoundResponse(res, 'Withdraw Id is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Withdraw Data Get Successfully', withdraw);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
