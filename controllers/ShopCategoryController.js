// import url from 'url';
import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
// new API
export const addCategory = async (req, res) => {
	try {
		const { name, isVisibleOnCustomerBottomNavigation, status, icon } = req.body;
		const insertVal = {
			name: name,
			isVisibleOnCustomerBottomNavigation,
			label: name.replace(/\s+/g, '-').toLowerCase(),
			icon,
			status: status
		};
		const product = await new ShopCategoryModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Category Added Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateCategory = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, isVisibleOnCustomerBottomNavigation, icon, status } = req.body;

		const updateVal = {
			name,
			isVisibleOnCustomerBottomNavigation,
			icon,
			status
		};
		const category = await ShopCategoryModel.findOneAndUpdate({ _id: id }, { $set: updateVal }, { runValidators: true, new: true });
		if (!category) {
			return apiResponse.notFoundResponse(res, 'Category is not found!');
		}
		return apiResponse.successResponseWithData(res, 'Category Update Successfully', category);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getCategory = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const categories = await ShopCategoryModel.aggregate([
			{
				$match: {
					$or: [{ name: { $regex: keyword, $options: 'i' } }, { status: { $regex: keyword, $options: 'i' } }]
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
			categories: categories[0]?.category,
			totalDoc: categories[0]?.totalCount[0]?.count ? categories[0]?.totalCount[0]?.count : 0
		});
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
		const categories = await ShopCategoryModel.aggregate([
			{
				$match: {
					$or: [{ name: { $regex: keyword, $options: 'i' } }, { status: { $regex: keyword, $options: 'i' } }],
					status: 'active',
					isVisibleOnCustomerBottomNavigation: true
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
			categories: categories[0]?.category,
			totalDoc: categories[0]?.totalCount[0]?.count ? categories[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deleteCategory = async (req, res) => {
	try {
		const { id } = req.params;

		const category = await ShopCategoryModel.findByIdAndDelete(id);
		if (!category) {
			return apiResponse.notFoundResponse(res, 'Category is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Category Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const shopCategoryDetails = async (req, res) => {
	try {
		const { id } = req.params;
		const shopCategory = await ShopCategoryModel.findOne({ _id: id });
		return apiResponse.successResponseWithData(res, 'Shop Sub Category Get Successfully', shopCategory);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
