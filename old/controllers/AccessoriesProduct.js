import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { ProductModel } from '../models/ProductModel.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
// import { ProductTypeModel } from '../models/ProductType.js';
import { UserModel } from '../models/UserModel.js';
import { SaveProductModel } from '../models/SaveProductModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import axios from 'axios';

import Obj from 'mongoose';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
const ObjectId = Obj.Types.ObjectId;
//new
export const addProduct = async (req, res) => {
	try {
		const { name, description, category, tags, variants, images, discounts, status } = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ label: 'accessories' });
		if (!isShopCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Shop Category!');
		}

		const isCategoryExist = await CategoryModel.findOne({ _id: category, shopCategory: isShopCategoryExist._id });
		if (!isCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Category!');
		}

		const insertVal = {
			vendor: req?.user?.id,
			name,
			description,
			shopCategory: isShopCategoryExist?._id,
			category: isCategoryExist?._id,
			tags,
			variants,
			images,
			discounts,
			status
		};
		const product = await new AccessoriesProductModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Product Added Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateProduct = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, description, category, tags, variants, images, discounts, status } = req.body;

		// Find the product by ID
		const product = await AccessoriesProductModel.findOne({ _id: id, vendor: req?.user?.id });

		if (!product) {
			return apiResponse.notFoundResponse(res, 'Product is not found!');
		}

		// Update the product fields
		product.name = name ?? product.name;
		product.description = description ?? product.description;
		product.category = category ?? product.category;
		product.tags = tags ?? product.tags;
		product.variants = variants ?? product.variants;
		product.images = images ?? product.images;
		product.discounts = discounts ?? product.discounts;
		product.status = status ?? product.status;

		// Save the updated product
		const updatedProduct = await product.save();

		return apiResponse.successResponseWithData(res, 'Product Updated Successfully', updatedProduct);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getProductsForVendors = async (req, res) => {
	try {
		const page_size = parseInt(req.query.per_page) || 10;
		const page_number = parseInt(req.query.page_number) || 1;
		const keyword = req.query.keyword || '';

		const skip = page_size * (page_number - 1);

		const products = await AccessoriesProductModel.aggregate([
			{
				$lookup: {
					from: 'shopcategories',
					localField: 'shopCategory',
					foreignField: '_id',
					as: 'shopCategory'
				}
			},
			{ $unwind: { path: '$shopCategory', preserveNullAndEmptyArrays: true } },
			{
				$lookup: {
					from: 'categories',
					localField: 'category',
					foreignField: '_id',
					as: 'category'
				}
			},
			{ $unwind: { path: '$category', preserveNullAndEmptyArrays: true } },
			{ $sort: { createdAt: -1 } },
			{
				$addFields: {
					price: {
						$toString: { $arrayElemAt: ['$variants.price', 0] }
					},
					_id: {
						$toString: '$_id'
					},
					quantity: {
						$toString: { $arrayElemAt: ['$variants.inventory.quantity', 0] }
					},
					createdAt: {
						$dateToString: {
							format: '%Y-%m-%d',
							date: '$createdAt'
						}
					}
				}
			},
			{
				$match: {
					vendor: new ObjectId(req.user.id),
					$or: [
						{ name: { $regex: keyword, $options: 'i' } },
						{ _id: { $regex: keyword, $options: 'i' } },
						{ description: { $regex: keyword, $options: 'i' } },
						{ 'variants.title': { $regex: keyword, $options: 'i' } },
						{ 'variants.sku': { $regex: keyword, $options: 'i' } },
						{ price: { $regex: keyword, $options: 'i' } },
						{ quantity: { $regex: keyword, $options: 'i' } },
						{ 'category.name': { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } }
					]
				}
			},
			{
				$facet: {
					product: [{ $skip: skip }, { $limit: page_size }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Products Get Successfully', {
			products: products[0]?.product || [],
			totalDoc: products[0]?.totalCount[0]?.count || 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const deleteProducts = async (req, res) => {
	try {
		const { id } = req.params;
		if (req?.user?.performingRole === 'admin') {
			const product = await AccessoriesProductModel.findOneAndDelete({ _id: id });
			if (!product) {
				return apiResponse.notFoundResponse(res, 'Product is not found!');
			}
		} else {
			const product = await AccessoriesProductModel.findOneAndDelete({ _id: id, vendor: new ObjectId(req?.user?.id) });
			if (!product) {
				return apiResponse.notFoundResponse(res, 'Product is not found!');
			}
		}

		return apiResponse.successResponseWithData(res, 'Product Delete Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const accessoriesProductDetails = async (req, res) => {
	try {
		const { id } = req.params;
		let product = null;
		if (req?.user?.performingRole === 'admin') {
			product = await AccessoriesProductModel.findOne({ _id: id });
		} else {
			product = await AccessoriesProductModel.findOne({ _id: id, vendor: new ObjectId(req?.user?.id) });
		}

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

// const filterStoresByDistance = async (latitude, longitude, requiredDistance, stores) => {
// 	const filteredStores = [];
// 	for (const store of stores) {
// 		const { latitude: storeLat, longitude: storeLng } = store.businessAddress.google;
// 		const response = await axios.get(`https://maps.googleapis.com/maps/api/distancematrix/json`, {
// 			params: {
// 				origins: `${latitude},${longitude}`,
// 				destinations: `${storeLat},${storeLng}`,
// 				key: process.env.GOOGLE_MAPS_API_KEY
// 			}
// 		});

// 		const distanceInMeters = response.data.rows[0]?.elements[0]?.distance?.value;
// 		if (distanceInMeters / 1000 <= requiredDistance) {
// 			filteredStores.push(store._id);
// 		}
// 	}
// 	return filteredStores;
// };
const haversineDistance = (lat1, lon1, lat2, lon2) => {
	const toRad = (value) => (value * Math.PI) / 180;

	const R = 6371; // Radius of Earth in kilometers
	const dLat = toRad(lat2 - lat1);
	const dLon = toRad(lon2 - lon1);

	const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	const distanceKm = R * c;
	const distanceMiles = distanceKm * 0.621371;

	return distanceMiles;
};

const filterStoresByDistance = async (latitude, longitude, requiredDistance, stores) => {
	return stores
		.filter((store) => {
			const { latitude: storeLat, longitude: storeLng } = store.businessAddress.google;
			const distance = haversineDistance(latitude, longitude, storeLat, storeLng); // now returns miles
			return distance <= requiredDistance;
		})
		.map((store) => store._id);
};
// Filter Products API
export const accessoriesFilterProducts = async (req, res) => {
	try {
		const {
			category,
			shopCategoryId,
			min,
			max,
			requiredDistance,
			store,
			latitude,
			longitude,
			storeType,
			keyword,
			brandName,
			page_number = 1,
			per_page = 10
		} = req.query;

		let vendorIds = [];
		let stores = [];

		if (store) {
			stores = [store];
		} else {
			let storeQuery = { performingRole: 'accessories' };

			if (storeType) {
				storeQuery.storeType = storeType;
			} else {
				const allStores = await UserModel.find({ performingRole: 'accessories' }).select({ storeType: 1, businessAddress: 1 });

				const localHybridStores = allStores.filter((store) => store.storeType === 'local' || store.storeType === 'hybrid');
				const nearbyVendorIds = await filterStoresByDistance(latitude, longitude, requiredDistance, localHybridStores);
				const hybridVendorIdsAlreadyUsed = new Set(
					nearbyVendorIds.filter((store) => store.storeType === 'hybrid').map((store) => store._id.toString())
				);

				const onlineVendorIds = allStores
					.filter((store) => store.storeType === 'online' || (store.storeType === 'hybrid' && !hybridVendorIdsAlreadyUsed.has(store._id.toString())))
					.map((store) => store._id.toString());

				vendorIds = [...new Set([...nearbyVendorIds.map((s) => s._id.toString()), ...onlineVendorIds])];
			}

			if (storeType) {
				if (storeType === 'local') {
					const allStores = await UserModel.find({
						performingRole: 'accessories',
						storeType: { $in: ['local', 'hybrid'] }
					}).select({ _id: 1, storeType: 1, businessAddress: 1 });

					const inRangeStores =
						latitude && longitude && requiredDistance ? await filterStoresByDistance(latitude, longitude, requiredDistance, allStores) : [];

					vendorIds = inRangeStores.map((store) => store._id.toString());
				}
				if (storeType === 'online') {
					const stores = await UserModel.find({
						performingRole: 'accessories',
						storeType: { $in: ['online', 'hybrid'] }
					}).select('_id');
					vendorIds = stores.map((s) => s._id.toString());
				}
			}
		}

		const matchConditions = { status: 'active' };
		if (category) {
			matchConditions.category = new ObjectId(category);
		}
		if (shopCategoryId) matchConditions.shopCategory = new ObjectId(shopCategoryId);
		matchConditions.vendor = { $in: vendorIds?.map((id) => new ObjectId(id)) };
		if (stores.length > 0) matchConditions.vendor = { $in: stores.map((id) => new ObjectId(id)) };
		if (keyword) matchConditions.$or = [{ tags: { $regex: keyword, $options: 'i' } }];
		if (brandName) matchConditions.brandName = brandName;

		const priceMin = parseFloat(min) || 0;
		const priceMax = parseFloat(max) || Infinity;
		const skip = (parseInt(page_number) - 1) * parseInt(per_page);
		const parsedLimit = parseInt(per_page);

		// Aggregation to get total count with filtered variants
		const countAggregation = [
			{ $match: matchConditions },
			{
				$lookup: {
					from: 'categories',
					localField: 'category',
					foreignField: '_id',
					as: 'category'
				}
			},
			{ $unwind: '$category' },
			{ $match: { 'category.status': 'active' } },
			{
				$addFields: {
					filteredVariants: {
						$filter: {
							input: '$variants',
							as: 'variant',
							cond: {
								$and: [{ $gte: ['$$variant.price', priceMin] }, { $lte: ['$$variant.price', priceMax] }]
							}
						}
					}
				}
			},
			{ $match: { filteredVariants: { $ne: [] } } },
			{ $count: 'totalCount' }
		];

		const countResult = await AccessoriesProductModel.aggregate(countAggregation);
		const totalCount = countResult[0]?.totalCount || 0;

		// Main aggregation
		const aggregationQuery = [
			{ $match: matchConditions },
			// Lookup category
			{
				$lookup: {
					from: 'categories', // Adjust to your actual collection name
					localField: 'category',
					foreignField: '_id',
					as: 'category'
				}
			},
			// Unwind category
			{ $unwind: '$category' },
			// Filter where category.status is active
			{ $match: { 'category.status': 'active' } },
			// Filter variants by price
			{
				$addFields: {
					variants: {
						$filter: {
							input: '$variants',
							as: 'variant',
							cond: {
								$and: [{ $gte: ['$$variant.price', priceMin] }, { $lte: ['$$variant.price', priceMax] }]
							}
						}
					}
				}
			},
			// Only keep products with at least one variant
			{ $match: { variants: { $ne: [] } } },
			{ $sort: { createdAt: 1 } },
			{ $skip: skip },
			{ $limit: parsedLimit }
		];

		const filteredProducts = await AccessoriesProductModel.aggregate(aggregationQuery);

		const populatedProducts = await AccessoriesProductModel.populate(filteredProducts, [
			{ path: 'shopCategory' },
			{ path: 'category' },
			{ path: 'vendor', select: ['_id', 'email', 'fullName', 'businessName', 'performingRole', 'storeType'] }
		]);

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', {
			totalDoc: totalCount,
			products: populatedProducts
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'Failed to fetch filtered products');
	}
};

// {
// 	$unwind: '$variants'
// },
// ...(min && max
// 	? [
// 			{
// 				$match: {
// 					'variants.price': { $gte: parseFloat(min), $lte: parseFloat(max) }
// 				}
// 			}
// 		]
// 	: []),
// {
// 	$group: {
// 		_id: '$_id',
// 		name: { $first: '$name' },
// 		description: { $first: '$description' },
// 		variants: { $push: '$variants' },
// 		shopCategory: { $first: '$shopCategory' },
// 		category: { $first: '$category' },
// 		vendor: { $first: '$vendor' },
// 		tags: { $first: '$tags' },
// 		images: { $first: '$images' },
// 		discounts: { $first: '$discounts' },
// 		totalInventoryCount: { $first: '$totalInventoryCount' }
// 	}
// },
export const addAccessoriesProductfromAdmin = async (req, res) => {
	try {
		const { name, description, category, tags, variants, images, discounts, vendor } = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ label: 'accessories' });
		if (!isShopCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Shop Category!');
		}

		const isCategoryExist = await CategoryModel.findOne({ _id: category, shopCategory: isShopCategoryExist._id });
		if (!isCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Category!');
		}

		const insertVal = {
			vendor: vendor,
			name,
			description,
			shopCategory: isShopCategoryExist?._id,
			category: isCategoryExist?._id,
			tags,
			variants,
			images,
			discounts
		};
		const product = await new AccessoriesProductModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Product Added Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const updateAccessoriesProductFromAdmin = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, description, category, tags, variants, images, discounts, vendor } = req.body;

		// Find the product by ID
		const product = await AccessoriesProductModel.findOne({ _id: id });

		if (!product) {
			return apiResponse.notFoundResponse(res, 'Product is not found!');
		}

		// Update the product fields
		product.name = name ?? product.name;
		product.description = description ?? product.description;
		product.category = category ?? product.category;
		product.tags = tags ?? product.tags;
		product.variants = variants ?? product.variants;
		product.images = images ?? product.images;
		product.discounts = discounts ?? product.discounts;
		product.vendor = vendor ?? product.vendor;

		// Save the updated product
		const updatedProduct = await product.save();

		return apiResponse.successResponseWithData(res, 'Product Updated Successfully', updatedProduct);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
