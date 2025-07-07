import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import Obj from 'mongoose';
import { TempMergingMetrcAndDroppzCategoryModel } from '../models/TempMergingMetrcCat.js';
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
		const category = await new CategoryModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Category Added Successfully', category);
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
		const category = await CategoryModel.findOne({ _id: id });
		if (!category) {
			return apiResponse.notFoundResponse(res, 'Category is not found!');
		}
		Object.assign(category, updateVal);
		await category.save();
		return apiResponse.successResponseWithData(res, 'Category Update Successfully', category);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const categoryDetails = async (req, res) => {
	try {
		const { id } = req.params;
		const category = await CategoryModel.findOne({ _id: id });
		return apiResponse.successResponseWithData(res, 'Category Get Successfully', category);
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
		const category_id = req?.query?.category_id ? req?.query?.category_id : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await CategoryModel.aggregate([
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
					'$or': [
						{ name: { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } }
					],

					'shopCategory._id': { $regex: category_id, $options: 'i' },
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

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			categories: category[0]?.category,
			totalDoc: category[0]?.totalCount[0]?.count ? category[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getActiveCategoryByShopCategoryId = async (req, res) => {
	try {
		const { id } = req.params;
		if (!ObjectId.isValid(id)) {
			return apiResponse.ErrorResponse(res, 'Invalid Shop Category Id');
		}
		const category = await CategoryModel.find({ shopCategory: id, status: 'active' }).sort({ orderNumber: 1 });

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			categories: category
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getActiveCategoryByCategoryId = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const shopCategoryLabel = req?.query?.shopCategoryLabel ? req?.query?.shopCategoryLabel : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await CategoryModel.aggregate([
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

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			categories: category[0]?.category,
			totalDoc: category[0]?.totalCount[0]?.count ? category[0]?.totalCount[0]?.count : 0
		});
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
		const category = await CategoryModel.aggregate([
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

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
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

		const category = await CategoryModel.findByIdAndDelete(id);
		if (!category) {
			return apiResponse.notFoundResponse(res, 'Category is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Category Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getActiveCannabisCategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await CategoryModel.aggregate([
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
					'shopCategory.label': {
						$toString: '$shopCategory.label'
					}
				}
			},
			{
				$match: {
					'$or': [{ name: { $regex: keyword, $options: 'i' } }],
					'shopCategory.label': 'cannabis',
					'status': 'active'
				}
			},
			{ $sort: { orderNumber: 1 } }
		]);

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			categories: category
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const insertAutoCategoryMappings = async (req, res) => {
	try {
		const { metrcCategoryName, dropzCategoryId } = req.body;

		// Validate input
		if (!metrcCategoryName || !ObjectId.isValid(dropzCategoryId)) {
			return apiResponse.validationErrorWithData(res, 'Missing required fields.', req.body);
		}

		// Prepare bulk operations for upsert (insert if not exists, update if exists)
		const insertVal = {
			metrcCategory: metrcCategoryName,
			droppzCategory: dropzCategoryId,
			vendor: req?.user?.id,
			createdBy: 'admin'
		};
		await TempMergingMetrcAndDroppzCategoryModel.findOneAndUpdate(
			{ vendor: req?.user?.id, createdBy: 'admin', metrcCategory: metrcCategoryName },
			insertVal,
			{ runValidators: true, upsert: true, new: true }
		);

		return apiResponse.successResponseWithData(res, 'Category mappings saved successfully.');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'An error occurred while saving data.');
	}
};

export const updateAutoCategoryMappings = async (req, res) => {
	try {
		const { id } = req.params;
		const { metrcCategoryName, dropzCategoryId } = req.body;

		// Validate input
		if (!metrcCategoryName || !ObjectId.isValid(dropzCategoryId)) {
			return apiResponse.validationErrorWithData(res, 'Missing required fields.', req.body);
		}

		// Prepare bulk operations for upsert (insert if not exists, update if exists)
		const updateVale = {
			metrcCategory: metrcCategoryName,
			droppzCategory: dropzCategoryId
		};
		const data = await TempMergingMetrcAndDroppzCategoryModel.findOneAndUpdate({ _id: id }, updateVale, { runValidators: true, new: true });

		return apiResponse.successResponseWithData(res, 'Category mappings updated successfully.', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'An error occurred while saving data.');
	}
};
export const getAllMappingCategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const category = await TempMergingMetrcAndDroppzCategoryModel.aggregate([
			{
				$lookup: {
					from: 'categories',
					localField: 'id',
					foreignField: 'droppzCategory',
					let: {
						droppzCategory: '$droppzCategory'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$droppzCategory'] }] }
							}
						}
					],
					as: 'droppzCategory'
				}
			},
			{ $unwind: '$droppzCategory' },

			{
				$match: {
					$or: [{ metrcCategory: { $regex: keyword, $options: 'i' } }, { 'droppzCategory.name': { $regex: keyword, $options: 'i' } }],
					createdBy: 'admin'
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					category: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			categories: category[0]?.category,
			totalDoc: category[0]?.totalCount[0]?.count ? category[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getAutoCategoryMapping = async (req, res) => {
	try {
		const { id } = req.params;

		// Validate input

		const data = await TempMergingMetrcAndDroppzCategoryModel.findOne({ _id: id });

		return apiResponse.successResponseWithData(res, 'Category mappings updated successfully.', data);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'An error occurred while saving data.');
	}
};
