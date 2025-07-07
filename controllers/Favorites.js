import * as apiResponse from '../helpers/apiResponse.js';
import { FavoriteModel } from '../models/Favorites.js';
import { ProductModel } from '../models/ProductModel.js';
import { UserModel } from '../models/UserModel.js';
import { logger } from '../helpers/logger.js';
import Obj from 'mongoose';
import { checkProductExists } from './ProductController.js';
import { CannabisProductModel } from '../models/CannabisProduct.js';
import { SeedProductModel } from '../models/SeedProduct.js';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
const ObjectId = Obj.Types.ObjectId;

export const addFavoriteProduct = async (req, res) => {
	try {
		const { productId } = req.body;

		const productIdCheck = await checkProductExists(productId);

		if (!productIdCheck) {
			return apiResponse.notFoundResponse(res, 'Product is not found!');
		}
		const insertVal = { customerId: req.user.id, productId, type: 'product' };
		const product = await new FavoriteModel(insertVal).save();

		return apiResponse.successResponseWithData(res, 'Favorite Product Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const addFavoriteStore = async (req, res) => {
	try {
		const { vendorId } = req.body;

		const vendorCheck = await UserModel.findOne({
			_id: vendorId,
			role: { $in: ['cannabis', 'accessories', 'seed'] },
			status: 'active'
		});
		if (!vendorCheck) {
			return apiResponse.notFoundResponse(res, 'Vendor is not found!');
		}
		const insertVal = { customerId: req.user.id, vendorId, type: 'store' };
		const vendor = await new FavoriteModel(insertVal).save();

		return apiResponse.successResponseWithData(res, 'Favorite Store Added Successfully', vendor);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const favoriteProductList = async (req, res) => {
	try {
		const favoriteProducts = await FavoriteModel.find({
			customerId: new ObjectId(req.user.id),
			type: 'product'
		});

		if (!favoriteProducts.length) {
			return apiResponse.successResponseWithData(res, 'No favorite products found', []);
		}

		const productIds = favoriteProducts.map((fav) => fav.productId);

		const productModels = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];

		// Find products in all three models
		const productPromises = productModels.map((model) => model.find({ _id: { $in: productIds } }));

		const productResults = await Promise.all(productPromises);

		// Combine product data with favorite details
		const allProducts = productResults.flat().map((product) => {
			const favoriteInfo = favoriteProducts.find((fav) => fav.productId.toString() === product._id.toString());
			return {
				...product.toObject(),
				favoriteId: favoriteInfo?._id,
				addedAt: favoriteInfo?.createdAt // Add any favorite-specific info if needed
			};
		});

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', allProducts);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const favoriteStoreList = async (req, res) => {
	try {
		const vendors = await FavoriteModel.aggregate([
			{
				$lookup: {
					from: 'users',
					let: {
						vid: '$vendorId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$vid'] }, { $eq: ['$status', 'active'] }] }
							}
						},
						{
							$project: {
								verification: 0,
								password: 0
							}
						}
					],
					as: 'store'
				}
			},
			{ $unwind: '$store' },

			{
				$match: {
					customerId: new ObjectId(req.user.id),
					type: 'store'
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Favorite Vendor Get Successfully', vendors);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const subscriberStoreListbyVendor = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const subscribers = await FavoriteModel.aggregate([
			{
				$lookup: {
					from: 'customers',
					let: {
						cid: '$customerId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$customer', '$$cid'] }] }
							}
						},
						{
							$lookup: {
								from: 'users',
								let: {
									cid: '$customer'
								},
								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$_id', '$$cid'] }] }
										}
									},
									{
										$addFields: {
											state: {
												$toString: '$address.state'
											},
											dob: {
												$toString: '$dob'
											}
										}
									},
									{
										$project: {
											fullName: 1,
											state: 1,
											dob: 1
										}
									}
								],
								as: 'users'
							}
						},
						{
							$unwind: {
								path: '$users',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$addFields: {
								isMedicalInfo: {
									$toBool: '$marijuanaCardNumber'
								}
							}
						},
						{
							$project: {
								isMedicalInfo: 1,
								users: 1
							}
						},

						{
							$replaceRoot: {
								// merge fields of and move them all the way up
								newRoot: { $mergeObjects: ['$$ROOT', '$users'] }
							}
						}
					],
					as: 'customerId'
				}
			},
			{ $unwind: '$customerId' },

			{
				$replaceRoot: {
					// merge fields of and move them all the way up
					newRoot: { $mergeObjects: ['$$ROOT', '$customerId'] }
				}
			},

			{
				$match: {
					$or: [
						{ fullName: { $regex: keyword, $options: 'i' } },
						{ isMedicalInfo: { $eq: keyword.toLowerCase() === 'yes' } },
						{ dob: { $regex: keyword, $options: 'i' } },
						{ state: { $regex: keyword, $options: 'i' } }
					],
					vendorId: new ObjectId(req.user.id),
					type: 'store'
				}
			},
			{
				$project: {
					customerId: 0,
					users: 0,
					vendorId: 0,
					type: 0,
					createdAt: 0,
					updatedAt: 0
				}
			},
			{
				$facet: {
					subscriber: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Subscribers Get Successfully', {
			subscribers: subscribers[0]?.subscriber,
			totalDoc: subscribers[0]?.totalCount[0]?.count ? subscribers[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {}
};
export const deleteFavorite = async (req, res) => {
	try {
		const { id } = req.params;

		const data = await FavoriteModel.findOneAndDelete({ _id: id, customerId: req.user.id });
		if (!data) {
			return apiResponse.notFoundResponse(res, 'Favorite is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
