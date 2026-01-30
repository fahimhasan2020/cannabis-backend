import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { RoleModel } from '../models/RoleModel.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
export const addRole = async (req, res) => {
	try {
		const { name, permission, status } = req.body;
		const insertVal = {
			name: name,
			permission,
			vendorId: req.user.vendorId,
			status: status
		};
		const role = await new RoleModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Role Added Successfully', role);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateRole = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, permission, status } = req.body;
		const updateVal = {
			name: name,
			permission,
			status: status
		};
		const role = await RoleModel.findOneAndUpdate(
			{ _id: id, vendorId: new ObjectId(req.user.vendorId) },
			{ $set: updateVal },
			{ runValidators: true, new: true }
		);
		if (!role) {
			return apiResponse.notFoundResponse(res, 'Role is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Role Update Successfully', role);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getRoles = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const role = await RoleModel.aggregate([
			{
				$match: {
					$or: [{ name: { $regex: keyword, $options: 'i' } }, { status: { $regex: keyword, $options: 'i' } }]
				}
			},
			{ $limit: limit },
			{ $skip: skip },
			{ $sort: { _id: -1 } }
		]);

		let totalDoc = await RoleModel.countDocuments();

		return apiResponse.successResponseWithData(res, 'Roles Get Successfully', { role, totalDoc });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deleteRoles = async (req, res) => {
	try {
		const { id } = req.params;

		const role = await RoleModel.findByIdAndDelete(id);
		if (!role) {
			return apiResponse.notFoundResponse(res, 'Role is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Role Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getRoleById = async (req, res) => {
	try {
		const { id } = req.params;

		const role = await RoleModel.findById(id);
		if (!role) {
			return apiResponse.notFoundResponse(res, 'Role is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Role Get Successfully', role);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
