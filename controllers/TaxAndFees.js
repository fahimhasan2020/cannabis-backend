import { TaxAndFeesModel } from '../models/TaxAndFees.js';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import StateModel from '../models/StateModel.js';

export const addTaxAndFees = async (req, res) => {
	try {
		const { state, stateTax, stateExciseTax } = req.body;

		const existing = await TaxAndFeesModel.findOne({ state });
		if (existing) {
			return apiResponse.validationErrorWithData(res, 'Tax entry for this state already exists');
		}

		const insertData = {
			state,
			stateTax,
			stateExciseTax,
			createdBy: 'admin'
		};

		const taxEntry = await new TaxAndFeesModel(insertData).save();
		const data = {
			state,
			stateTax,
			stateExciseTax,
			createdBy: 'admin'
		};
		return apiResponse.successResponseWithData(res, 'Tax and Fees Added Successfully', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getAllTaxAndFees = async (req, res) => {
	try {
		const page = parseInt(req.query.page_number) > 0 ? parseInt(req.query.page_number) : 1;
		const limit = parseInt(req.query.per_page) > 0 ? parseInt(req.query.per_page) : 10;
		const skip = (page - 1) * limit;
		const keyword = req.query.keyword ? req.query.keyword.trim() : '';

		// Build search query
		const searchQuery = {
			createdBy: 'admin',
			...(keyword && { state: { $regex: keyword, $options: 'i' } }) // Case-insensitive search on 'state'
		};

		const totalCount = await TaxAndFeesModel.countDocuments(searchQuery);

		const data = await TaxAndFeesModel.find(searchQuery).select({ createdBy: 1, state: 1, stateTax: 1, stateExciseTax: 1 }).skip(skip).limit(limit);

		const taxAndfees = {
			taxAndfees: data,
			totalDoc: totalCount
		};

		return apiResponse.successResponseWithData(res, 'Tax and Fees List', taxAndfees);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getAllStates = async (req, res) => {
	try {
		const data = await StateModel.find({}, { stateCode: 1, stateName: 1, _id: 0 }).sort({ stateName: 1 });
		return apiResponse.successResponseWithData(res, 'States List', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getTaxAndFeesById = async (req, res) => {
	try {
		const data = await TaxAndFeesModel.findById(req?.params?.id).select({ createdBy: 1, state: 1, stateTax: 1, stateExciseTax: 1 });
		if (!data) {
			return apiResponse.notFoundResponse(res, 'Tax entry not found');
		}
		return apiResponse.successResponseWithData(res, 'Tax and Fees Detail', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateTaxAndFees = async (req, res) => {
	try {
		const { state, stateTax, stateExciseTax } = req.body;

		// Check if another document with the same state exists
		const duplicate = await TaxAndFeesModel.findOne({
			state: state,
			_id: { $ne: req.params.id }
		});

		if (duplicate) {
			return apiResponse.validationErrorWithData(res, 'Another tax entry with this state already exists.');
		}

		const updated = await TaxAndFeesModel.findByIdAndUpdate(req.params.id, { state, stateTax, stateExciseTax }, { new: true }).select({
			createdBy: 1,
			state: 1,
			stateTax: 1,
			stateExciseTax: 1
		});

		if (!updated) {
			return apiResponse.notFoundResponse(res, 'Tax entry not found');
		}

		return apiResponse.successResponseWithData(res, 'Tax and Fees Updated Successfully', updated);
	} catch (err) {
		logger.error('Error updating Tax and Fees:', err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deleteTaxAndFees = async (req, res) => {
	try {
		const deleted = await TaxAndFeesModel.findByIdAndDelete(req.params.id);
		if (!deleted) {
			return apiResponse.notFoundResponse(res, 'Tax entry not found');
		}
		return apiResponse.successResponse(res, 'Tax and Fees Deleted Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
