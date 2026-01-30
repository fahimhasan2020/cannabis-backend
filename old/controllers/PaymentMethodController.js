// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { PaymentMethodModel } from '../models/PaymentMethodModel.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
export const addPaymentMethod = async (req, res) => {
	try {
		const { name, accountNumber } = req.body;
		const insertVal = {
			name: name,
			userId: req?.user?.id,
			accountNumber,
			status: 'active'
		};
		const paymentMethod = await new PaymentMethodModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Payment Method Added Successfully', paymentMethod);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updatePaymentMethod = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, accountNumber, status } = req.body;

		const updateVal = {
			name,
			accountNumber,
			status
		};
		const paymentMethod = await PaymentMethodModel.findOneAndUpdate(
			{ _id: id, userId: req?.user?.id },
			{ $set: updateVal },
			{ runValidators: true, new: true }
		);
		if (!paymentMethod) {
			return apiResponse.notFoundResponse(res, 'Payment Method is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Payment Method Update Successfully', paymentMethod);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getPaymentMethod = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const paymentMethods = await PaymentMethodModel.aggregate([
			{
				$match: {
					userId: new ObjectId(req.user.id),
					status: 'active'
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					paymentMethod: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Payment Method Get Successfully', {
			paymentMethods: paymentMethods[0]?.paymentMethod,
			totalDoc: paymentMethods[0]?.totalCount[0]?.count ? paymentMethods[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deletePaymnetMethod = async (req, res) => {
	try {
		const { id } = req.params;

		const paymentMethod = await PaymentMethodModel.findOneAndDelete({ _id: id, userId: req?.user?.id });
		if (!paymentMethod) {
			return apiResponse.notFoundResponse(res, 'Payment Method is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Payment Method Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
