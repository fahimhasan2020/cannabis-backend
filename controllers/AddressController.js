import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { AddressModel } from '../models/AddressModel.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';

export const addAddress = async (req, res) => {
	try {
		const { streetNumber, state, county, defaultAddress, description, apartment, google, name, radius, phone } = req.body;
		let count = 0;
		let unique = 0;
		if (!name) {
			count = await AddressModel.countDocuments({ userId: req.user.id });
		} else {
			unique = await AddressModel.countDocuments({ userId: req.user.id, name });
		}
		if (unique > 0) {
			return apiResponse.ErrorResponse(res, 'Address name is already exist!');
		}
		if (defaultAddress) {
			// Ensure only one default address per user
			await AddressModel.updateMany({ userId: req.user.id }, { defaultAddress: false });
		}

		const insertVal = {
			userId: req.user.id,
			streetNumber,
			state,
			county,
			description,
			apartment,
			radius,
			defaultAddress,
			google,
			name: name ? name : `Address ${++count}`,
			phone
		};
		const address = await AddressModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Address Added Successfully', address);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getUserAddress = async (req, res) => {
	try {
		const address = await AddressModel.find({ userId: req.user.id });
		return apiResponse.successResponseWithData(res, 'Get Address Successfully', address);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateAddress = async (req, res) => {
	try {
		const { id } = req.params;
		const { streetNumber, state, description, apartment, county, defaultAddress, radius, google, name, phone } = req.body;

		const updateVal = { streetNumber, state, description, county, defaultAddress, apartment, radius, google, name, phone };
		if (defaultAddress) {
			// Ensure only one default address per user
			await AddressModel.updateMany({ userId: req.user.id }, { defaultAddress: false });
		}
		const address = await AddressModel.findOneAndUpdate({ _id: id }, { $set: updateVal }, { runValidators: true, new: true });
		if (!address) {
			return apiResponse.notFoundResponse(res, 'Address is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Address Update Successfully', address);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deleteAddress = async (req, res) => {
	try {
		const { id } = req.params;

		const address = await AddressModel.findByIdAndDelete(id);
		if (!address) {
			return apiResponse.notFoundResponse(res, 'Address is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Address Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
