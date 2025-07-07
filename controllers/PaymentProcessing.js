import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { PaymentProcessingModel } from '../models/PaymentProcessingModel.js';

//new API

export const transactionHistoryVendorWise = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const transactions = await PaymentProcessingModel.find({
			$or: [
				{ status: { $regex: keyword, $options: 'i' } },
				{ amount: { $regex: keyword, $options: 'i' } },
				{ 'transactionData.transactionId': { $regex: keyword, $options: 'i' } }
			],
			vendor: req?.user?.id
		})
			.limit(limit)
			.skip(skip)
			.sort({ id: -1 });

		const totalDoc = await PaymentProcessingModel.countDocuments({
			$or: [
				{ status: { $regex: keyword, $options: 'i' } },
				{ amount: { $regex: keyword, $options: 'i' } },
				{ 'transactionData.transactionId': { $regex: keyword, $options: 'i' } }
			],
			vendor: req?.user?.id
		});
		return apiResponse.successResponseWithData(res, 'Transaction history Successfully', { transactions, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const transactionHistory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;

		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const transactions = await PaymentProcessingModel.find({
			$or: [
				{ status: { $regex: keyword, $options: 'i' } },
				{ amount: { $regex: keyword, $options: 'i' } },
				{ 'transactionData.transactionId': { $regex: keyword, $options: 'i' } }
			]
		})
			.limit(limit)
			.skip(skip)
			.sort({ id: -1 });

		const totalDoc = await PaymentProcessingModel.countDocuments({
			$or: [
				{ status: { $regex: keyword, $options: 'i' } },
				{ amount: { $regex: keyword, $options: 'i' } },
				{ 'transactionData.transactionId': { $regex: keyword, $options: 'i' } }
			]
		});
		return apiResponse.successResponseWithData(res, 'Transaction history Successfully', { transactions, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const transactionDetails = async (req, res) => {
	try {
		const { id } = req.params;

		const transaction = await PaymentProcessingModel.findOne({ _id: id });

		return apiResponse.successResponseWithData(res, 'Transaction Get Successfully', transaction);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
