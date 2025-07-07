import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { CategoryModel } from '../models/CategoryModel.js';
import { SubCategoryModel } from '../models/SubcategoryModel.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
export const addSubCategory = async (req, res) => {
	try {
		const { name, status, category, orderNumber, icon } = req.body;
		const checkExistCategory = await CategoryModel.findOne({ _id: category });
		if (!checkExistCategory) {
			return apiResponse.notFoundResponse(res, 'Category is not found!');
		}
		const insertVal = {
			name: name,
			icon,
			category,
			orderNumber,
			status: status
		};
		const subcategory = await new SubCategoryModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Sub Category Added Successfully', subcategory);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateSubCategory = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, status, category, orderNumber, icon } = req.body;
		const checkExistCategory = await CategoryModel.findOne({ _id: category });
		if (!checkExistCategory) {
			return apiResponse.notFoundResponse(res, 'Category is not found!');
		}
		const updateVal = {
			name,
			category,
			icon,
			orderNumber,
			status
		};
		const subcategory = await SubCategoryModel.findOne({ _id: id });
		if (!subcategory) {
			return apiResponse.notFoundResponse(res, 'Sub Category is not found!');
		}
		Object.assign(subcategory, updateVal);
		await subcategory.save();
		return apiResponse.successResponseWithData(res, 'Sub Category Update Successfully', subcategory);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getActiveSubcategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const category_id = req?.query?.category_id ? req?.query?.category_id : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const subcategory = await SubCategoryModel.aggregate([
			{
				$lookup: {
					from: 'categories',
					localField: 'id',
					foreignField: 'category',
					let: {
						categoryId: '$category'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$categoryId'] }] }
							}
						}
					],
					as: 'category'
				}
			},
			{ $unwind: '$category' },
			{
				$addFields: {
					'category._id': {
						$toString: '$category._id'
					}
				}
			},
			{
				$match: {
					'$or': [
						{ name: { $regex: keyword, $options: 'i' } },
						{ 'category.name': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],

					'category._id': { $regex: category_id, $options: 'i' },
					'status': 'active'
				}
			},
			{ $sort: { orderNumber: 1 } },
			{
				$facet: {
					subcategory: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Sub Categories Get Successfully', {
			subcategories: subcategory[0]?.subcategory,
			totalDoc: subcategory[0]?.totalCount[0]?.count ? subcategory[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getActiveSubcategoryByCategoryId = async (req, res) => {
	try {
		const { id } = req.params;
		if (!ObjectId.isValid(id)) {
			return apiResponse.ErrorResponse(res, 'Invalid Category Id');
		}
		const subcategory = await SubCategoryModel.find({ category: id }).sort({ orderNumber: 1 });

		return apiResponse.successResponseWithData(res, 'Sub Categories Get Successfully', {
			subcategories: subcategory
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAllSubcategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const subcategory = await SubCategoryModel.aggregate([
			{
				$lookup: {
					from: 'categories',
					localField: 'id',
					foreignField: 'category',
					let: {
						categoryId: '$category'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$categoryId'] }] }
							}
						}
					],
					as: 'category'
				}
			},
			{ $unwind: '$category' },
			{
				$match: {
					$or: [
						{ name: { $regex: keyword, $options: 'i' } },
						{ 'category.name': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					]
				}
			},
			{ $sort: { orderNumber: 1 } },
			{
				$facet: {
					subcategory: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Sub Categories Get Successfully', {
			subcategories: subcategory[0]?.subcategory,
			totalDoc: subcategory[0]?.totalCount[0]?.count ? subcategory[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const deleteSubCategory = async (req, res) => {
	try {
		const { id } = req.params;

		const subcategory = await SubCategoryModel.findByIdAndDelete(id);
		if (!subcategory) {
			return apiResponse.notFoundResponse(res, 'Sub Category is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Sub Category Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
