import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import Obj from 'mongoose';
import { ShopSubCategoryModel } from '../models/ShopSubCategoryModel.js';
const ObjectId = Obj.Types.ObjectId;
//new API
export const addCategory = async (req, res) => {
	try {
		const { name, status, shopCategory, orderNumber, icon } = req.body;
		const checkExistShopCategory = await ShopCategoryModel.findOne({ _id: shopCategory });
		if (!checkExistShopCategory) {
			return apiResponse.notFoundResponse(res, 'Shop category is not found!');
		}
		const insertVal = {
			name: name,
			icon,
			shopCategory,
			orderNumber,
			status: status
		};
		const category = await new ShopSubCategoryModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Shop Sub Category Added Successfully', category);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateCategory = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, status, shopCategory, orderNumber, icon } = req.body;
		const checkExistShopCategory = await ShopCategoryModel.findOne({ _id: shopCategory });
		if (!checkExistShopCategory) {
			return apiResponse.notFoundResponse(res, 'Shop category is not found!');
		}
		const updateVal = {
			name,
			shopCategory,
			icon,
			orderNumber,
			status
		};
		const category = await ShopSubCategoryModel.findOne({ _id: id });
		if (!category) {
			return apiResponse.notFoundResponse(res, 'Shop Sub Category is not found!');
		}
		Object.assign(category, updateVal);
		await category.save();
		return apiResponse.successResponseWithData(res, 'Shop Sub Category Update Successfully', category);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getAllCategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await ShopSubCategoryModel.aggregate([
			{
				$lookup: {
					from: 'shopcategories',
					localField: 'id',
					foreignField: 'shopCategory',
					let: {
						categoryId: '$shopCategory'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$categoryId'] }] }
							}
						}
					],
					as: 'shopCategory'
				}
			},
			{ $unwind: '$shopCategory' },
			{
				$addFields: {
					orderNumber: {
						$toString: '$orderNumber'
					}
				}
			},
			{
				$match: {
					$or: [
						{ name: { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ orderNumber: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					]
				}
			},
			{
				$addFields: {
					orderNumber: {
						$toInt: '$orderNumber'
					}
				}
			},
			{ $sort: { orderNumber: 1 } },
			{
				$facet: {
					category: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Shop Sub Categories Get Successfully', {
			categories: category[0]?.category,
			totalDoc: category[0]?.totalCount[0]?.count ? category[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const deleteCategory = async (req, res) => {
	try {
		const { id } = req.params;

		const category = await ShopSubCategoryModel.findByIdAndDelete(id);
		if (!category) {
			return apiResponse.notFoundResponse(res, 'Shop Sub Category is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Shop Sub Category Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getActiveCategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await ShopSubCategoryModel.aggregate([
			{
				$lookup: {
					from: 'shopcategories',
					localField: 'id',
					foreignField: 'shopCategory',
					let: {
						categoryId: '$shopCategory'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$categoryId'] }] }
							}
						}
					],
					as: 'shopCategory'
				}
			},
			{ $unwind: '$shopCategory' },
			{
				$addFields: {
					'shopCategory._id': {
						$toString: '$shopCategory._id'
					}
				}
			},
			{
				$match: {
					$or: [
						{ name: { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],
					status: 'active'
				}
			},
			{ $sort: { orderNumber: 1 } },
			{
				$facet: {
					category: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Shop Sub Categories Get Successfully', {
			categories: category[0]?.category,
			totalDoc: category[0]?.totalCount[0]?.count ? category[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getActiveCategoryByShopCategoryLabel = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const shopCategoryLabel = req?.query?.shopCategoryLabel ? req?.query?.shopCategoryLabel : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await ShopSubCategoryModel.aggregate([
			{
				$lookup: {
					from: 'shopcategories',
					localField: 'id',
					foreignField: 'shopCategory',
					let: {
						categoryId: '$shopCategory'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$categoryId'] }, { $eq: ['$label', 'cannabis'] }] }
							}
						}
					],
					as: 'shopCategory'
				}
			},
			{ $unwind: '$shopCategory' },
			{
				$addFields: {
					'shopCategory._id': {
						$toString: '$shopCategory._id'
					}
				}
			},
			{
				$match: {
					'$or': [
						{ name: { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],
					'shopCategory.label': { $regex: shopCategoryLabel, $options: 'i' },
					'status': 'active'
				}
			},
			{ $sort: { orderNumber: 1 } },
			{
				$facet: {
					category: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Shop Sub Categories Get Successfully', {
			categories: category[0]?.category,
			totalDoc: category[0]?.totalCount[0]?.count ? category[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const shopSubCategoryDetails = async (req, res) => {
	try {
		const { id } = req.params;
		const shopSubCategory = await ShopSubCategoryModel.findOne({ _id: id });
		return apiResponse.successResponseWithData(res, 'Shop Sub Category Model Get Successfully', shopSubCategory);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
