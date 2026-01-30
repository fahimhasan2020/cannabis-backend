// controllers/feesController.js
import { logger } from '../helpers/logger.js';
import { FeesModel } from '../models/FeesModel.js';

import * as apiResponse from '../helpers/apiResponse.js';

/**
 * Create a new fee tier
 */
export const createFeeTier = async (req, res) => {
	try {
		const { minSubtotal, maxSubtotal, pickupFeeDroppz, selfDeliveryFeeDroppz, vendorDeliveryFee } = req.body;

		const criteria = { minSubtotal, maxSubtotal };

		const updateData = {
			pickupFeeDroppz,
			selfDeliveryFeeDroppz,
			vendorDeliveryFee
		};

		// Try to find and update
		const updated = await FeesModel.findOneAndUpdate(criteria, { $set: updateData }, { new: true });

		if (updated) {
			return apiResponse.successResponseWithData(res, 'Fee tier updated successfully', updated);
		}

		// If not found, create new
		const insertData = {
			minSubtotal,
			maxSubtotal,
			...updateData
		};

		const created = await new FeesModel(insertData).save();

		return apiResponse.successResponseWithData(res, 'Fee tier created successfully', created);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

/**
 * Get all fee tiers
 */
export const getAllFeeTiers = async (req, res) => {
	try {
		const page = parseInt(req.query.page_number) > 0 ? parseInt(req.query.page_number) : 1;
		const limit = parseInt(req.query.per_page) > 0 ? parseInt(req.query.per_page) : 10;
		const skip = (page - 1) * limit;

		const minSubtotalQuery = req.query.minSubtotal ? parseFloat(req.query.minSubtotal) : null;
		const maxSubtotalQuery = req.query.maxSubtotal ? parseFloat(req.query.maxSubtotal) : null;

		// Build dynamic query
		const query = {};
		if (minSubtotalQuery !== null) {
			query.minSubtotal = minSubtotalQuery;
		}
		if (maxSubtotalQuery !== null) {
			query.maxSubtotal = maxSubtotalQuery;
		}

		const totalCount = await FeesModel.countDocuments(query);

		const fees = await FeesModel.find(query).sort({ minSubtotal: 1 }).skip(skip).limit(limit);

		const response = {
			totalDoc: totalCount,
			records: fees
		};

		return apiResponse.successResponseWithData(res, 'Fee tiers fetched successfully', response);
	} catch (err) {
		logger.error('Error fetching fee tiers:', err);
		return apiResponse.ErrorResponse(res, err);
	}
};

/**
 * Get a single fee tier by ID
 */
export const getFeeTierById = async (req, res) => {
	try {
		const fee = await FeesModel.findById(req.params.id);
		if (!fee) {
			return apiResponse.notFoundResponse(res, 'Fee tier not found');
		}
		return apiResponse.successResponseWithData(res, 'Fee tier fetched successfully', fee);
	} catch (err) {
		logger.error('Error fetching fee tier by ID:', err);
		return apiResponse.ErrorResponse(res, err);
	}
};

/**
 * Update a fee tier by ID
 */
export const updateFeeTier = async (req, res) => {
	try {
		const { minSubtotal, maxSubtotal, pickupFeeDroppz, selfDeliveryFeeDroppz, vendorDeliveryFee } = req.body;

		// Check if a different record has the same minSubtotal and maxSubtotal
		const duplicate = await FeesModel.findOne({
			minSubtotal,
			maxSubtotal,
			_id: { $ne: req.params.id }
		});

		if (duplicate) {
			return apiResponse.validationErrorWithData(res, 'Another fee tier with the same minSubtotal and maxSubtotal already exists.');
		}

		const updated = await FeesModel.findByIdAndUpdate(
			req.params.id,
			{
				$set: {
					minSubtotal,
					maxSubtotal,
					pickupFeeDroppz,
					selfDeliveryFeeDroppz,
					vendorDeliveryFee
				}
			},
			{ new: true }
		);

		if (!updated) {
			return apiResponse.notFoundResponse(res, 'Fee tier not found');
		}

		return apiResponse.successResponseWithData(res, 'Fee tier updated successfully', updated);
	} catch (err) {
		logger.error('Error updating fee tier:', err);
		return apiResponse.ErrorResponse(res, err);
	}
};

/**
 * Delete a fee tier by ID
 */
export const deleteFeeTier = async (req, res) => {
	try {
		const deleted = await FeesModel.findByIdAndDelete(req.params.id);
		if (!deleted) {
			return apiResponse.notFoundResponse(res, 'Fee tier not found');
		}
		return apiResponse.successResponse(res, 'Fee tier deleted successfully');
	} catch (err) {
		logger.error('Error deleting fee tier:', err);
		return apiResponse.ErrorResponse(res, err);
	}
};
