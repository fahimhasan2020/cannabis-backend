import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import { ProductModel } from '../models/ProductModel.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
// import { ProductTypeModel } from '../models/ProductType.js';
import { UserModel } from '../models/UserModel.js';
import { SaveProductModel } from '../models/SaveProductModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import { FavoriteModel } from '../models/Favorites.js';
import axios from 'axios';
import { metrcAdminMerchantAccountSettingModel } from '../models/MetrcAdminMerchantAccount.js';
import { metrcVendorMerchantAccountSettingModel } from '../models/MetrcVendorMerchantAccount.js';
import { CannabisProductModel } from '../models/CannabisProduct.js';

import Obj from 'mongoose';
import { TaxAndFeesModel } from '../models/TaxAndFees.js';
import { TempMergingMetrcAndDroppzCategoryModel } from '../models/TempMergingMetrcCat.js';
import { TempMetrcProductModel } from '../models/TempMetrcProduct.js';
import { CannabisVendorModel } from '../models/CannabisVendor.js';
import { ShopSubCategoryModel } from '../models/ShopSubCategoryModel.js';
const ObjectId = Obj.Types.ObjectId;
//new
export const addProduct = async (req, res) => {
	try {
		const { name, description, category, tags, variants, images, discounts, status } = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ label: 'cannabis' });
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
		const product = await new CannabisProductModel(insertVal).save();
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
		const product = await CannabisProductModel.findOne({ _id: id, vendor: req?.user?.id });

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

		const products = await CannabisProductModel.aggregate([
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
					wholesale: {
						$toString: { $arrayElemAt: ['$variants.wholesale', 0] }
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
		const vendorId = req?.user?.id;

		const feesAndTaxes = await TaxAndFeesModel.findOne({ vendor: vendorId });
		return apiResponse.successResponseWithData(res, 'Products Get Successfully', {
			products: products[0]?.product || [],
			totalDoc: products[0]?.totalCount[0]?.count || 0,
			multiplier: feesAndTaxes?.multiplier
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
			const product = await CannabisProductModel.findOneAndDelete({ _id: id });
			if (!product) {
				return apiResponse.notFoundResponse(res, 'Product is not found!');
			}
		} else {
			const product = await CannabisProductModel.findOneAndDelete({ _id: id, vendor: new ObjectId(req?.user?.id) });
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

export const cannabisProductDetails = async (req, res) => {
	try {
		const { id } = req.params;
		let product = null;
		if (req?.user?.performingRole === 'admin') {
			product = await CannabisProductModel.findOne({ _id: id });
		} else {
			product = await CannabisProductModel.findOne({ _id: id, vendor: new ObjectId(req?.user?.id) });
		}

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
//new API
const fetchMETRCData = async (userId, url, state) => {
	const adminKey = await metrcAdminMerchantAccountSettingModel.findOne({ state });
	if (!adminKey) {
		throw new Error('Invalid State Selected.');
	}

	const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({ user: new ObjectId(userId) });
	if (!vendorApiKey) {
		throw new Error('No vendor API key found for this user.');
	}
	try {
		// Encode the credentials in Base64
		// const adminKey = await metrcAdminMerchantAccountSettingModel.findOne({ state });
		// if (!adminKey) {
		// 	throw new Error('Invalid State Selected.');
		// }
		// const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({ user: new ObjectId(userId) });

		const credentials = `${adminKey?.metrcVendorApiKey}:${vendorApiKey?.metrcUserApiKey}`;

		const encodedCredentials = Buffer.from(credentials).toString('base64');

		let config = {
			method: 'get',
			maxBodyLength: Infinity,
			url: `${adminKey?.sandboxUrl}/${url}`,
			headers: {
				Authorization: `Basic ${encodedCredentials}`
			}
		};

		const response = await axios.request(config);
		return response?.data?.Data ? response?.data?.Data : response?.data;
	} catch (err) {
		logger.error(err);

		const status = err?.response?.status || 500;
		const responseData = err?.response?.data;

		let fullMessage = '';

		// Handle known structured error responses
		if (responseData) {
			if (typeof responseData === 'string') {
				fullMessage = responseData;
			} else if (typeof responseData === 'object') {
				fullMessage = responseData.Message || responseData.message || '';
				const validationErrors = responseData.ValidationErrors || [];

				if (validationErrors.length > 0) {
					const validationMsg = validationErrors.map((e) => `${e?.Field || 'Field'}: ${e?.Message || e}`).join(', ');
					fullMessage += ` | ${validationMsg}`;
				}
			}
		}

		// Fallback if no useful message from response
		if (!fullMessage) {
			if (status === 401) fullMessage = 'Unauthorized access – invalid credentials or API key.';
			else if (status === 403) fullMessage = 'Forbidden – your credentials don’t allow this action.';
			else if (status === 404) fullMessage = 'Not found – the requested METRC endpoint does not exist.';
			else if (status === 500) fullMessage = 'METRC encountered a problem.';
			else fullMessage = err?.message || 'An unknown error occurred.';
		}

		throw new Error(`METRC API Error [${status}] (${url}): ${fullMessage}`);
	}
};
export const getMetrcAndSystemCategoryWiseList = async (req, res) => {
	try {
		const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({ user: new ObjectId(req?.user?.id) });
		if (!vendorApiKey?.licenseNumber) {
			return apiResponse.ErrorResponse(res, 'License Number Not Found');
		}

		const allMetrcData = [];
		let pageNumber = 1;
		const pageSize = 20;
		let hasMoreData = true;

		while (hasMoreData) {
			const currentPageData = await fetchMETRCData(
				req?.user?.id,
				`items/v2/categories?licenseNumber=${vendorApiKey?.licenseNumber}&pageNumber=${pageNumber}&pageSize=${pageSize}`,
				vendorApiKey?.metrcVendor?.state
			);

			if (Array.isArray(currentPageData) && currentPageData.length > 0) {
				allMetrcData.push(...currentPageData);
				pageNumber++;
			} else {
				hasMoreData = false; // stop loop when no more data
			}
		}

		const metrcCategoryTypes = [...new Set(allMetrcData.map((entry) => entry.ProductCategoryType).filter(Boolean))];

		const shopcategory = await ShopCategoryModel.findOne({ label: 'cannabis' });
		const systemCategories = await CategoryModel.find({ shopCategory: shopcategory._id }).select({ name: 1 });
		const systemCategoriesData = systemCategories.map((item) => ({ name: item?.name, id: item?._id }));

		const categoryMapping = metrcCategoryTypes.map((metrcCategory) => {
			// Find system category whose name includes the metrcCategory (case-insensitive)
			const matchedCategory = systemCategoriesData.find((cat) => cat.name?.toLowerCase() === metrcCategory.toLowerCase());

			if (matchedCategory) {
				return {
					metrcCategory,
					droppzPlatformCategories: { name: matchedCategory.name, id: matchedCategory.id }
				};
			} else {
				return {
					metrcCategory,
					droppzPlatformCategories: systemCategoriesData
				};
			}
		});

		return apiResponse.successResponseWithData(res, 'Product Categories Mapped Successfully', categoryMapping);
	} catch (err) {
		logger.error(err);

		return res.status(500).json({
			success: false,
			message: err.message?.startsWith('METRC API Error') ? err.message : 'Something Went Wrong!'
		});
		// return apiResponse.ErrorResponse(res, err);
	}
};
export const getUnmappedMetrcCategories = async (req, res) => {
	try {
		const vendorId = new ObjectId(req?.user?.id);

		// Step 1: Get Vendor API Key
		const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({ user: vendorId });
		if (!vendorApiKey?.licenseNumber) {
			return apiResponse.ErrorResponse(res, 'License Number Not Found');
		}

		// Step 2: Fetch all METRC categories via pagination
		const allMetrcData = [];
		let pageNumber = 1;
		const pageSize = 20;
		let hasMoreData = true;

		while (hasMoreData) {
			const currentPageData = await fetchMETRCData(
				req?.user?.id,
				`items/v2/categories?licenseNumber=${vendorApiKey.licenseNumber}&pageNumber=${pageNumber}&pageSize=${pageSize}`,
				vendorApiKey?.metrcVendor?.state
			);

			if (Array.isArray(currentPageData) && currentPageData.length > 0) {
				allMetrcData.push(...currentPageData);
				pageNumber++;
			} else {
				hasMoreData = false;
			}
		}

		const metrcCategoryTypes = [...new Set(allMetrcData.map((entry) => entry.ProductCategoryType).filter(Boolean))];

		// Step 3: Get all mapped METRC categories for this vendor
		const mappedEntries = await TempMergingMetrcAndDroppzCategoryModel.find({ $or: [{ vendor: vendorId }, { createdBy: 'admin' }] }).select(
			'metrcCategory'
		);
		const mappedMetrcCategoryNames = new Set(mappedEntries.map((entry) => entry.metrcCategory));

		// Step 4: Split mapped and unmapped categories
		const metrcMappedCategories = metrcCategoryTypes.filter((category) => mappedMetrcCategoryNames.has(category));
		const metrcUnmappedCategories = metrcCategoryTypes.filter((category) => !mappedMetrcCategoryNames.has(category));

		// Step 5: Fetch the "Temp" category
		const shopcategory = await ShopCategoryModel.findOne({ label: 'cannabis' });
		const tempCategory = await CategoryModel.findOne({ name: 'Temp', shopCategory: shopcategory?._id });

		if (!tempCategory) {
			return apiResponse.ErrorResponse(res, 'Temp Category Not Found');
		}

		// Step 6: Build response
		return apiResponse.successResponseWithData(res, 'METRC categories mapping status', {
			droppzPlatformCategories: [
				{
					name: tempCategory.name,
					id: tempCategory._id
				}
			],
			metrcMappedCategories,
			metrcUnmappedCategories
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

const fetchMETRCLicenseData = async (userAPIkey, state, url) => {
	try {
		// Encode the credentials in Base64
		const adminKey = await metrcAdminMerchantAccountSettingModel.findOne({ state: state });

		const credentials = `${adminKey?.metrcVendorApiKey}:${userAPIkey}`;

		const encodedCredentials = Buffer.from(credentials).toString('base64');

		let config = {
			method: 'get',
			maxBodyLength: Infinity,
			url: `${adminKey?.sandboxUrl}/${url}`,
			headers: {
				Authorization: `Basic ${encodedCredentials}`
			}
		};

		const response = await axios.request(config);

		return response?.data?.Data ? response?.data?.Data : response?.data;
	} catch (error) {
		logger.error(error);
		throw 'Invalid API Key';
	}
};
export const getLicenseNumberList = async (req, res) => {
	try {
		const userAPIkey = req.query.userAPIkey;
		const state = req.query.state;
		const metrcData = await fetchMETRCLicenseData(userAPIkey, state, 'facilities/v2');

		// Extract license numbers from the response

		const licenseNumbers =
			metrcData?.map((facility) => {
				return { label: facility?.License?.Number, value: facility?.License?.Number };
			}) || [];

		return apiResponse.successResponseWithData(res, 'License Numbers Retrieved Successfully', licenseNumbers);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateLicenseNumber = async (req, res) => {
	try {
		const { licenseNumber } = req?.body;
		await metrcVendorMerchantAccountSettingModel.findOneAndUpdate({ user: new ObjectId(req?.user?.id) }, { $set: { licenseNumber } });
		return apiResponse.successResponseWithData(res, 'License Numbers Updated Successfully');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';

// export const cannabisFilterProducts = async (req, res) => {
// 	try {
// 		const {
// 			category,
// 			store,
// 			latitude,
// 			longitude,
// 			requiredDistance,
// 			min,
// 			max,
// 			pickup,
// 			shipping,
// 			quickDeliveryProducts,
// 			medicalOnly,
// 			localOnly,
// 			droppzChoice,
// 			keyword,
// 			page_number = 1,
// 			limit = 10
// 		} = req.query;

// 		let storeQuery = {};
// 		if (store) storeQuery._id = store;
// 		if (medicalOnly) storeQuery.medicalOnly = true;
// 		if (localOnly) storeQuery.localOnly = true;

// 		// Fetch stores from the database
// 		const stores = await UserModel.find(storeQuery, 'address google').lean();

// 		// Prepare distance filtering with Google Maps API
// 		let filteredStores = stores;
// 		if (latitude && longitude && requiredDistance) {
// 			const origins = `${latitude},${longitude}`;
// 			const destinations = stores.map((store) => `${store.address.google.latitude},${store.address.google.longitude}`).join('|');

// 			const googleResponse = await axios.get(`https://maps.googleapis.com/maps/api/distancematrix/json`, {
// 				params: {
// 					origins,
// 					destinations,
// 					key: GOOGLE_MAPS_API_KEY
// 				}
// 			});

// 			if (googleResponse.data.status === 'OK') {
// 				filteredStores = stores.filter((store, index) => {
// 					const distance = googleResponse.data.rows[0].elements[index].distance?.value / 1000; // Convert to km
// 					return distance <= requiredDistance;
// 				});
// 			}
// 		}

// 		const storeIds = filteredStores.map((store) => store._id);
// 		let productQuery = { vendor: { $in: storeIds } };
// 		if (category) productQuery.category = category;
// 		if (min || max) productQuery['variants.price'] = { $gte: min || 0, $lte: max || Infinity };
// 		if (pickup) productQuery.pickup = true;
// 		if (shipping) productQuery.shipping = true;
// 		if (quickDeliveryProducts) productQuery.quickDeliveryProducts = true;
// 		if (droppzChoice) productQuery.droppzChoice = true;
// 		if (keyword) productQuery.name = { $regex: keyword, $options: 'i' };

// 		const products = await CannabisProductModel.find(productQuery)
// 			.skip((page_number - 1) * limit)
// 			.limit(parseInt(limit))
// 			.lean();

// 		res.status(200).json({ success: true, products });
// 	} catch (error) {
// 		console.error(error);
// 		res.status(500).json({ success: false, message: 'Internal Server Error' });
// 	}
// };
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

// 		const distanceInMeters = response.data.rows[0]?.elements[0].distance.value;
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
export const cannabisFilterProducts = async (req, res) => {
	try {
		const { category, shopCategoryId, min, max, store, requiredDistance, latitude, longitude, keyword, isDeliveryOnly, isMedicalOnly, brandName } =
			req.query;

		const perPage = parseInt(req.query.per_page) || 10;
		const pageNumber = parseInt(req.query.page_number) || 1;
		const skip = (pageNumber - 1) * perPage;

		// Fetch stores for distance filtering
		let vendorIds = [];
		if (latitude && longitude) {
			let stores = await UserModel.find({ performingRole: 'cannabis' }).select({ businessAddress: 1, shopSubCategory: 1 });

			if (isMedicalOnly === 'true') {
				const medicalCannabisRetailer = await ShopSubCategoryModel.findOne({
					label: 'medicalCannabisRetailer'
				}).select('_id');
				stores = stores.filter((v) => v?.shopSubCategory?._id?.equals(medicalCannabisRetailer?._id));
			}

			vendorIds = await filterStoresByDistance(latitude, longitude, requiredDistance, stores);
		}
		if (isDeliveryOnly === 'true') {
			const deliveryVendors = await CannabisVendorModel.find({
				'vendorId': { $in: vendorIds },
				'deliveryHours.isDeliveryOpen': true
			}).select('_id');

			vendorIds = deliveryVendors.map((v) => v?.vendorId?._id);
		}

		// Build match conditions dynamically
		const matchConditions = { status: 'active' };

		if (category) {
			matchConditions['category._id'] = new ObjectId(category);
		}
		if (shopCategoryId) matchConditions.shopCategory = new ObjectId(shopCategoryId);
		if (store) {
			matchConditions.vendor = new ObjectId(store);
		} else if (latitude && longitude) {
			matchConditions.vendor = { $in: vendorIds };
		}
		if (min && max) {
			matchConditions['variants.price'] = { $gte: parseFloat(min), $lte: parseFloat(max) };
		}
		if (keyword) {
			matchConditions.$or = [{ tags: { $regex: keyword, $options: 'i' } }];
		}
		if (brandName) {
			matchConditions.brandName = brandName;
		}

		const aggregationQuery = [];
		// Lookup category
		aggregationQuery.push({
			$lookup: {
				from: 'categories', // adjust this to your actual collection name
				localField: 'category',
				foreignField: '_id',
				as: 'category'
			}
		});

		// Unwind the category array (since $lookup returns an array)
		aggregationQuery.push({
			$unwind: '$category'
		});

		if (Object.keys(matchConditions).length > 0) {
			matchConditions['category.status'] = 'active';
			aggregationQuery.push({ $match: matchConditions });
		}

		aggregationQuery.push({
			$addFields: {
				variants: {
					$filter: {
						input: '$variants',
						as: 'variant',
						cond: {
							$and: [{ $gte: ['$$variant.price', parseFloat(min) || 0] }, { $lte: ['$$variant.price', parseFloat(max) || Infinity] }]
						}
					}
				}
			}
		});

		aggregationQuery.push({ $sort: { createdAt: -1 } }, { $skip: skip }, { $limit: perPage });

		const filteredProducts = await CannabisProductModel.aggregate(aggregationQuery);
		const populatedProducts = await CannabisProductModel.populate(filteredProducts, [
			{ path: 'shopCategory' },
			{ path: 'category' },
			{ path: 'vendor', select: ['_id', 'email', 'fullName', 'businessName', 'performingRole'] }
		]);

		// Optional pagination meta
		const countAggregation = [
			{
				$lookup: {
					from: 'categories',
					localField: 'category',
					foreignField: '_id',
					as: 'category'
				}
			},
			{ $unwind: '$category' },
			{ $match: matchConditions },
			{
				$addFields: {
					filteredVariants: {
						$filter: {
							input: '$variants',
							as: 'variant',
							cond: {
								$and: [{ $gte: ['$$variant.price', parseFloat(min) || 0] }, { $lte: ['$$variant.price', parseFloat(max) || Infinity] }]
							}
						}
					}
				}
			},
			{ $match: { filteredVariants: { $ne: [] } } },
			{ $count: 'totalCount' }
		];

		const countResult = await CannabisProductModel.aggregate(countAggregation);

		const totalCount = countResult[0]?.totalCount || 0;
		// const totalCount = await CannabisProductModel.countDocuments(matchConditions);
		// const totalPages = Math.ceil(totalCount / perPage);

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', {
			products: populatedProducts,

			totalDoc: totalCount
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
// const transformMetrcData = async (metrcData, keyword = '', pageSize = 10, pageNumber = 1, vendor) => {
// 	// Filter data based on keyword search
// 	const filteredData = metrcData.filter(
// 		(entry) => entry.Item.Name.toLowerCase().includes(keyword.toLowerCase()) || entry.Note.toLowerCase().includes(keyword.toLowerCase())
// 	);

// 	// Get total count before pagination
// 	const total = filteredData.length;

// 	// Implement pagination
// 	const startIndex = (pageNumber - 1) * pageSize;
// 	const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);
// 	const shopCategory = await ShopCategoryModel.findOne({ label: 'cannabis' }).select({ _id: -1 });

// 	const transformedData = paginatedData.map((entry) => {
// 		return {
// 			metrcId: entry.Item.Id,
// 			name: entry.Item.Name || 'Unknown Product',
// 			description: entry.Note || 'No description available.',
// 			shopCategory: shopCategory?._id,
// 			metrcCategory: entry?.Item?.ProductCategoryName, // Assuming a fixed category
// 			vendor: vendor,
// 			tags: [entry.Item.ProductCategoryName, 'organic'], // Example tag structure
// 			variants: [
// 				{
// 					title: entry.Item.Name,
// 					sku: entry.Label,
// 					price: 49.99, // Placeholder price, update as needed
// 					inventory: {
// 						quantity: entry.Quantity,
// 						policy: 'continue',
// 						management: 'metrc'
// 					},
// 					weight: {
// 						value: entry.UnitOfMeasureAbbreviation === 'g' ? entry.Quantity : 0,
// 						unit: entry.UnitOfMeasureAbbreviation
// 					},
// 					barcode: entry.Label,
// 					taxCode: 'TAX001' // Placeholder tax code
// 				}
// 			],
// 			images: [], // Add image URLs if available
// 			discounts: [] // Add discount details if applicable
// 		};
// 	});

// 	return { total, data: transformedData };
// };
const transformMetrcData = async (metrcData, keyword = '', pageSize = 10, pageNumber = 1, vendor) => {
	// Remove duplicates based on metrcId (entry.Item.Id)
	const uniqueMetrcData = Array.from(new Map(metrcData.map((entry) => [entry.Item.Id, entry])).values());

	// Filter data based on keyword search
	const filteredData = uniqueMetrcData.filter(
		(entry) => entry.Item.Name.toLowerCase().includes(keyword.toLowerCase()) || entry.Note.toLowerCase().includes(keyword.toLowerCase())
	);

	// Get total count before pagination
	const total = filteredData.length;

	// Implement pagination
	const startIndex = (pageNumber - 1) * pageSize;
	const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);
	const shopCategory = await ShopCategoryModel.findOne({ label: 'cannabis' }).select({ _id: -1 });

	const transformedData = paginatedData.map((entry) => {
		return {
			metrcId: entry.Item.Id,
			name: entry.Item.Name || 'Unknown Product',
			description: entry.Note || 'No description available.',
			shopCategory: shopCategory?._id,
			metrcCategory: entry?.Item?.ProductCategoryName,
			vendor: vendor,
			tags: [entry.Item.ProductCategoryName, 'organic'],
			variants: [
				{
					title: entry.Item.Name,
					sku: entry.Label,
					price: 49.99,
					inventory: {
						quantity: entry.Quantity,
						policy: 'continue',
						management: 'metrc'
					},
					weight: {
						value: entry.UnitOfMeasureAbbreviation === 'g' ? entry.Quantity : 0,
						unit: entry.UnitOfMeasureAbbreviation
					},
					barcode: entry.Label,
					taxCode: 'TAX001'
				}
			],
			images: [],
			discounts: []
		};
	});

	return { total, data: transformedData };
};

export const getMetrcProductList = async (req, res) => {
	try {
		const { keyword = '', per_page = 10, page_number = 1 } = req.query;
		const pageSize = parseInt(per_page, 10);
		const pageNumber = parseInt(page_number, 10);
		const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({ user: new ObjectId(req?.user?.id) });

		const metrcData = await fetchMETRCData(
			req?.user?.id,
			`packages/v2/active?licenseNumber=${vendorApiKey?.licenseNumber}&lastModifiedStart=2021-01-01&lastModifiedEnd=2030-01-01&pageNumber=1&pageSize=10`,
			vendorApiKey?.metrcVendor?.state
		);
		const { total, data } = await transformMetrcData(metrcData, keyword, pageSize, pageNumber, req?.user?.id);

		return apiResponse.successResponseWithData(res, 'Products fetched successfully', { data, totalDoc: total });
	} catch (error) {
		console.error(error);
		return apiResponse.ErrorResponse(res, 'Failed to fetch products');
	}
};

export const getDroppzCategory = async (req, res) => {
	try {
		const shopcategory = await ShopCategoryModel.findOne({ label: 'cannabis' });
		const category = await CategoryModel.find({ status: 'active', shopCategory: shopcategory._id }).select({ name: 1, shopCategory: 0 });
		return apiResponse.successResponseWithData(res, 'Categories Get Successfully', {
			categories: category
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const metrcBulkUploadData = async (req, res) => {
	try {
		// Validate request body
		const products = req.body;
		if (!Array.isArray(products) || products.length === 0) {
			return apiResponse.ErrorResponse(res, 'Request body must contain an array of products');
		}

		// Insert the data into the database
		const insertedProducts = await CannabisProductModel.insertMany(products);

		// Return response
		return apiResponse.successResponseWithData(res, 'Products uploaded successfully', insertedProducts);
	} catch (error) {
		console.error(error);
		return apiResponse.ErrorResponse(res, 'Failed to upload products');
	}
};
export const addCannabisProductfromAdmin = async (req, res) => {
	try {
		const { name, description, category, tags, variants, images, discounts, vendor } = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ label: 'cannabis' });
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
		const product = await new CannabisProductModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Product Added Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const updateCannabisProductFromAdmin = async (req, res) => {
	try {
		const { id } = req.params;
		const { name, description, category, tags, variants, images, discounts, vendor } = req.body;

		// Find the product by ID
		const product = await CannabisProductModel.findOne({ _id: id });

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

export const storeTaxAndCategoryMappings = async (req, res) => {
	try {
		const { categoryMappings } = req.body;
		const vendorId = req?.user?.id;

		// Validate input
		if (!Array.isArray(categoryMappings)) {
			return apiResponse.validationErrorWithData(res, 'Missing required fields.', req.body);
		}

		// Save tax and fees
		await TaxAndFeesModel.findOneAndUpdate({ vendor: vendorId }, { vendor: vendorId }, { runValidators: true, upsert: true, new: true });

		// Prepare bulk operations for upsert (insert if not exists, update if exists)
		const bulkOps = categoryMappings.map(({ metrcCategory, droppzCategoryId }) => ({
			updateOne: {
				filter: { vendor: vendorId, metrcCategory },
				update: {
					$set: {
						droppzCategory: droppzCategoryId,
						vendor: vendorId,
						metrcCategory
					}
				},
				upsert: true
			}
		}));

		await TempMergingMetrcAndDroppzCategoryModel.bulkWrite(bulkOps);

		return apiResponse.successResponseWithData(res, 'Fees and category mappings saved successfully.');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'An error occurred while saving data.');
	}
};
const generateUniqueId = () => Math.floor(1000000 + Math.random() * 9000000);

const ensureUniqueProductId = async () => {
	let uniqueId;
	let isUnique = false;

	while (!isUnique) {
		uniqueId = Math.floor(1000000 + Math.random() * 9000000); // 7-digit number
		const existingProduct = await CannabisProductModel.findOne({ _id: uniqueId });
		if (!existingProduct) isUnique = true;
	}
	return uniqueId;
};
export const productImport = async (req, res) => {
	try {
		console.log('Scheduler started: Fetching and processing data');

		const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({
			user: new ObjectId(req?.user?.id)
		});

		if (!vendorApiKey) {
			return res.status(404).json({ success: false, message: 'Vendor API Key not found.' });
		}

		const licenseNumber = vendorApiKey?.licenseNumber;
		const state = vendorApiKey?.metrcVendor?.state;
		const vendorId = req?.user?.id;

		// Step 0: Load category mapping
		const categoryMappings = await TempMergingMetrcAndDroppzCategoryModel.find({
			$or: [{ vendor: vendorId }, { createdBy: 'admin' }]
		});

		if (categoryMappings.length < 1) {
			return apiResponse.ErrorResponse(res, 'Please merge METRC and our system category before importing.');
		}

		// Step 1: Fetch active packages
		const allActivePackages = [];
		const allPackageId = new Set();
		const seenItemIds = new Set();
		let page = 1;
		let fetched = [];

		do {
			fetched = await fetchMETRCData(
				vendorId,
				`packages/v2/active?licenseNumber=${licenseNumber}&lastModifiedStart=2021-01-01&lastModifiedEnd=2030-01-01&pageNumber=${page}&pageSize=20`,
				state
			);

			if (fetched?.length) {
				for (const pkg of fetched) {
					const packageId = pkg.Id;
					const itemId = pkg?.Item?.Id;

					if (!allPackageId.has(packageId) && !seenItemIds.has(itemId)) {
						if (!pkg?.IsTestingSample && !pkg?.IsTestingSample) {
							allPackageId.add(packageId);
							if (itemId) seenItemIds.add(itemId);
							allActivePackages.push(pkg);
						}
					}
				}
				page++;
			}
		} while (fetched?.length === 20);

		// Step 2: Fetch all incoming transfers
		const allIncomingTransfers = [];
		const seenDeliveryIds = new Set();
		page = 1;

		do {
			const fetched = await fetchMETRCData(
				vendorId,
				`transfers/v2/incoming?licenseNumber=${licenseNumber}&lastModifiedStart=2021-01-01&lastModifiedEnd=2030-01-01&pageNumber=${page}&pageSize=20`,
				state
			);

			if (fetched?.length) {
				for (const transfer of fetched) {
					const deliveryId = transfer?.DeliveryId;
					if (deliveryId && !seenDeliveryIds.has(deliveryId)) {
						seenDeliveryIds.add(deliveryId);
						allIncomingTransfers.push({
							DeliveryId: deliveryId,
							ReceivedPackageCount: transfer?.ReceivedPackageCount || 0
						});
					}
				}
				page++;
			}
		} while (fetched?.length === 20);

		// Step 3: Build packageId -> delivery price map
		const packageToDeliveryMap = {};

		for (const transfer of allIncomingTransfers) {
			const deliveryId = transfer?.DeliveryId;
			if (!deliveryId) continue;

			const wholesalePackages = await fetchMETRCData(vendorId, `transfers/v2/deliveries/${deliveryId}/packages/wholesale`, state);

			// New API to fetch ReceivedQuantity
			let allReceivedPackages = [];
			let page = 1;
			let fetchedPage;

			do {
				fetchedPage = await fetchMETRCData(vendorId, `transfers/v2/deliveries/${deliveryId}/packages?pageNumber=${page}&pageSize=20`, state);
				if (Array.isArray(fetchedPage)) {
					allReceivedPackages.push(...fetchedPage);
				}
				page++;
			} while (Array.isArray(fetchedPage) && fetchedPage.length === 20);

			(wholesalePackages || []).forEach((pkg) => {
				const receivedMatch = allReceivedPackages.find((rpkg) => rpkg.PackageId === pkg.PackageId);
				const receivedCount = receivedMatch?.ReceivedQuantity ?? 1;

				if (!packageToDeliveryMap[pkg.PackageId]) {
					packageToDeliveryMap[pkg.PackageId] = {
						ReceiverWholesalePrice: pkg.ReceiverWholesalePrice,
						ReceivedPackageCount: receivedCount,
						deliveryId: deliveryId
					};
				}
			});
		}

		const shopCategory = await ShopCategoryModel.findOne({ label: 'cannabis' });
		const feesAndTaxes = await TaxAndFeesModel.findOne({ vendor: req?.user?.id });
		const stateAndFeesTax = await TaxAndFeesModel.findOne({ state: state, createdBy: 'admin' });

		// Step 4: Format final products
		const formattedData = allActivePackages
			.map((pkg, i) => {
				const pricingInfo = packageToDeliveryMap[pkg.Id];
				const rawWholesale = pricingInfo ? pricingInfo.ReceiverWholesalePrice : 0;
				const receivedCount = pricingInfo ? pricingInfo.ReceivedPackageCount : 1;
				// const exactWholesale = parseFloat((rawWholesale / receivedCount).toFixed(2));
				const exactWholesale = rawWholesale != null ? parseFloat((rawWholesale / receivedCount).toFixed(2)) : null;
				if (exactWholesale === null || exactWholesale < 0.25) {
					return null;
				}
				const menuPrice = parseFloat((exactWholesale * feesAndTaxes?.multiplier).toFixed(2));
				const processingFee = parseFloat((menuPrice * (feesAndTaxes?.processingFee / 100)).toFixed(2));
				const droppzPrice = parseFloat((menuPrice + processingFee).toFixed(2));
				const stateTax = stateAndFeesTax?.stateTax ? stateAndFeesTax?.stateTax : 10;
				const exciseTax = stateAndFeesTax?.stateExciseTax ? stateAndFeesTax?.stateExciseTax : 15;
				const stateSalesTax = parseFloat((droppzPrice * (stateTax / 100)).toFixed(2));
				const afterSalesTax = parseFloat((droppzPrice - stateSalesTax).toFixed(2));
				const stateExciseTax = parseFloat((afterSalesTax * (exciseTax / 100)).toFixed(2));
				const afterExciseTax = parseFloat((afterSalesTax - stateExciseTax).toFixed(2));
				const localExciseTax = parseFloat((afterExciseTax * (feesAndTaxes?.localExciseTex / 100)).toFixed(2));
				const totalTax = parseFloat((stateSalesTax + stateExciseTax + localExciseTax).toFixed(2));

				const storeProfit = parseFloat((droppzPrice - processingFee - totalTax).toFixed(2));
				const profitMargin = parseFloat(((storeProfit / 100) * 100).toFixed(2));

				const images = (pkg.Item?.ProductImages || []).map((img) => img.Url || img);
				const metrcCategory = pkg.Item?.ProductCategoryType || 'Uncategorized';
				const droppzCategoryEntry = categoryMappings.find((item) => item.metrcCategory === metrcCategory);

				return {
					metrcId: pkg.Item.Id,
					packageId: pkg.Id,
					deliveryId: pricingInfo?.deliveryId,
					temporaryTestData: {
						receiverWholesalePrice: rawWholesale,
						ReceivedPackageCount: receivedCount
					},
					name: pkg.Item?.Name || 'Unknown Product',
					description: pkg.Item?.Description || pkg.Note || 'No description available.',
					category: droppzCategoryEntry?.droppzCategory?._id || null,
					shopCategory: shopCategory?._id || null,
					metrcCategory,
					vendor: vendorId,
					tags: [metrcCategory, pkg.Item?.StrainName, 'organic'].filter(Boolean),
					variants: [
						{
							title: pkg.Item?.Name || 'Variant',
							sku: pkg.Label || '',
							wholesale: exactWholesale,
							menuPrice,
							processingFee,
							price: droppzPrice,
							stateSalesTax,
							stateExciseTax,
							localExciseTax,
							totalTax,
							storeProfit,
							profitMargin,
							inventory: {
								quantity: pkg.Quantity || 0,
								policy: 'continue',
								management: 'metrc'
							},
							weight: {
								value: pkg?.Item?.UnitWeight,
								unit: pkg.Item?.UnitWeightUnitOfMeasureName
							},
							barcode: pkg.Label || ''
						}
					],
					images
				};
			})
			.filter(Boolean);

		// Step 5: Filter valid vs invalid products
		const validData = formattedData.filter((product) => {
			return (
				product.name &&
				product.category &&
				product.shopCategory &&
				product.variants?.length > 0 &&
				product.variants[0].price &&
				product.variants[0].sku &&
				product.vendor
			);
		});

		const invalidData = formattedData.filter((product) => {
			return !validData.includes(product) && (product.variants?.[0]?.wholesale == null || product.variants[0].wholesale < 0.25);
		});

		// Log invalids (optional, can be removed in prod)
		// if (invalidData.length > 0) {
		// 	console.warn(
		// 		'Invalid product entries found:',
		// 		invalidData.map((p) => ({
		// 			name: p.name,
		// 			metrcId: p.metrcId,
		// 			category: p.category,
		// 			sku: p.variants?.[0]?.sku,
		// 			price: p.variants?.[0]?.price
		// 		}))
		// 	);
		// }

		if (validData.length === 0) {
			return res.status(400).json({
				success: false,
				message: 'No valid products found to import.',
				invalidData: invalidData.map((p) => ({
					name: p.name,
					metrcId: p.metrcId,
					category: p.category,
					sku: p.variants?.[0]?.sku,
					price: p.variants?.[0]?.price
				}))
			});
		}

		// === Assign _id and variantId ===
		for (const product of validData) {
			if (!product._id) {
				product._id = await ensureUniqueProductId();
			}
			if (product.variants && Array.isArray(product.variants)) {
				product.variants.forEach((variant) => {
					if (!variant.variantId) {
						variant.variantId = generateUniqueId();
					}
				});
			}
		}
		const bulkOps = validData.map((product) => {
			const { _id, ...updateData } = product;

			return {
				updateOne: {
					filter: { metrcId: product.metrcId, vendor: product.vendor },
					update: {
						$set: updateData,
						$setOnInsert: { _id } // Only set _id if inserting
					},
					upsert: true
				}
			};
		});

		await CannabisProductModel.bulkWrite(bulkOps);
		const invalidBulkops = invalidData.map((product) => {
			const { _id, ...updateData } = product;

			return {
				updateOne: {
					filter: { metrcId: product.metrcId, vendor: product.vendor },
					update: {
						$set: updateData,
						$setOnInsert: { _id } // Only set _id if inserting
					},
					upsert: true
				}
			};
		});

		await CannabisProductModel.bulkWrite(bulkOps);
		await TempMetrcProductModel.bulkWrite(invalidBulkops);

		return res.status(200).json({
			success: true,
			totalImported: validData.length,
			totalSkipped: invalidData.length,
			message: 'Products imported successfully.',
			skippedItems: invalidData.map((p) => ({
				name: p.name,
				metrcId: p.metrcId,
				category: p.category,
				sku: p.variants?.[0]?.sku,
				price: p.variants?.[0]?.price
			}))
		});
	} catch (err) {
		console.log(err);
		logger.error('error', err);
		return res.status(500).json({
			success: false,
			message: err.message?.startsWith('METRC API Error') ? err.message : 'Error processing product import.'
		});
	}
};

export const updatePrice = async (req, res) => {
	try {
		let { processingFeePercent, multiplier } = req.body;
		multiplier = multiplier ? multiplier : 2.6;
		processingFeePercent = processingFeePercent ? processingFeePercent / 100 : 0.03;
		const products = await CannabisProductModel.find();

		for (const product of products) {
			let modified = false;

			product.variants = product.variants.map((variant) => {
				const wholesale = variant.price;
				const storeMenu = parseFloat((wholesale * multiplier).toFixed(2));
				const processingFee = parseFloat((storeMenu * processingFeePercent).toFixed(2));
				const newPrice = parseFloat((storeMenu + processingFee).toFixed(2));

				variant.wholesale = wholesale;
				variant.price = newPrice;

				modified = true;
				return variant;
			});

			if (modified) {
				await product.save();
			}
		}
		return res.status(200).json({
			success: true,
			data: products
		});
	} catch (err) {
		console.error('Product import error:', err.message);
		return res.status(500).json({ success: false, message: 'Error processing product import.' });
	}
};

// export const updateFeesAndTaxes = async (req, res) => {
// 	try {
// 		const { processingFee, multiplier, stateSaleTax, stateExciseTax, localExciseTex } = req.body;

// 		const vendorId = req?.user?.id;

// 		// Update or create tax and fee record for the vendor
// 		const feesAndTaxes = await TaxAndFeesModel.findOneAndUpdate(
// 			{ vendor: vendorId },
// 			{
// 				vendor: vendorId,
// 				processingFee,
// 				multiplier,
// 				stateSaleTax,
// 				stateExciseTax,
// 				localExciseTex
// 			},
// 			{
// 				runValidators: true,
// 				upsert: true,
// 				new: true
// 			}
// 		);

// 		return apiResponse.successResponseWithData(res, 'Fees and tax data saved successfully.', feesAndTaxes);
// 	} catch (err) {
// 		console.error('Error updating tax and fee data:', err);
// 		return apiResponse.ErrorResponse(res, 'An error occurred while saving data.');
// 	}
// };

export const updateFeesAndTaxes = async (req, res) => {
	try {
		const { processingFee, multiplier, stateSaleTax, stateExciseTax, localExciseTex } = req.body;

		const vendorId = req?.user?.id;

		// Step 1: Save or update tax & fee settings
		const feesAndTaxes = await TaxAndFeesModel.findOneAndUpdate(
			{ vendor: vendorId },
			{
				vendor: vendorId,
				processingFee,
				multiplier,
				stateSaleTax,
				stateExciseTax,
				localExciseTex
			},
			{
				runValidators: true,
				upsert: true,
				new: true
			}
		);
		const vendorApiKey = await metrcVendorMerchantAccountSettingModel.findOne({
			user: new ObjectId(req?.user?.id)
		});

		if (!vendorApiKey) {
			return res.status(404).json({ success: false, message: 'Vendor API Key not found.' });
		}

		const state = vendorApiKey?.metrcVendor?.state;
		const stateAndFeesTax = await TaxAndFeesModel.findOne({ state: state, createdBy: 'admin' });

		const saleTaxRate = stateAndFeesTax?.stateTax ? stateAndFeesTax?.stateTax : 10;
		const exciseTaxRate = stateAndFeesTax?.stateExciseTax ? stateAndFeesTax?.stateExciseTax : 15;
		// Step 2: Destructure from updated feesAndTaxes (avoid using nested calls repeatedly)
		const { processingFee: pf, multiplier: mul, localExciseTex: localTaxRate } = feesAndTaxes;

		// Step 3: Fetch all products
		const allProducts = await CannabisProductModel.find({ vendor: vendorId });

		for (const product of allProducts) {
			if (!Array.isArray(product.variants)) continue;

			const updatedVariants = product.variants.map((variant) => {
				const wholesale = variant.wholesale || 0;

				const menuPrice = parseFloat((wholesale * mul).toFixed(2));
				const fee = parseFloat((menuPrice * (pf / 100)).toFixed(2));
				const droppzPrice = parseFloat((menuPrice + fee).toFixed(2));

				const saleTax = parseFloat((droppzPrice * (saleTaxRate / 100)).toFixed(2));
				const afterSales = parseFloat((droppzPrice - saleTax).toFixed(2));
				const exciseTax = parseFloat((afterSales * (exciseTaxRate / 100)).toFixed(2));
				const afterExcise = parseFloat((afterSales - exciseTax).toFixed(2));
				const localTax = parseFloat((afterExcise * (localTaxRate / 100)).toFixed(2));
				const totalTax = parseFloat((saleTax + exciseTax + localTax).toFixed(2));

				const storeProfit = parseFloat((droppzPrice - fee - totalTax).toFixed(2));
				const profitMargin = parseFloat(((storeProfit / 100) * 100).toFixed(2));

				return {
					...variant.toObject(), // 💥 important: clone the plain object
					menuPrice,
					processingFee: fee,
					price: droppzPrice,
					stateSalesTax: saleTax,
					stateExciseTax: exciseTax,
					localExciseTax: localTax,
					totalTax,
					storeProfit,
					profitMargin
				};
			});

			// Update the product
			await CannabisProductModel.updateOne(
				{ _id: product._id },
				{
					$set: {
						variants: updatedVariants,
						updatedAt: new Date()
					}
				}
			);
		}

		return apiResponse.successResponseWithData(res, 'Fees and taxes updated, and product prices recalculated successfully.', feesAndTaxes);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'An error occurred while saving data.');
	}
};
export const getFeesAndTaxes = async (req, res) => {
	try {
		const vendorId = req?.user?.id;

		const feesAndTaxes = await TaxAndFeesModel.findOne({ vendor: vendorId });

		return apiResponse.successResponseWithData(res, 'Fees and tax data retrieved successfully.', feesAndTaxes);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, 'An error occurred while fetching tax and fee data.');
	}
};
export const getTempMetrcForVendors = async (req, res) => {
	try {
		const page_size = parseInt(req.query.per_page) || 10;
		const page_number = parseInt(req.query.page_number) || 1;
		const keyword = req.query.keyword || '';

		const skip = page_size * (page_number - 1);

		const products = await TempMetrcProductModel.aggregate([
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
					wholesale: {
						$toString: { $arrayElemAt: ['$variants.wholesale', 0] }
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

export const storeProductAPI = async (req, res) => {
	try {
		const { products } = req.body;

		if (!Array.isArray(products) || products.length === 0) {
			return res.status(400).json({ message: 'Products array is required.' });
		}

		const storedProducts = [];
		const invalidProducts = [];

		for (const { productTempId, categoryId } of products) {
			if (!productTempId || !categoryId) {
				invalidProducts.push({ productTempId, categoryId, reason: 'Missing productTempId or categoryId' });
				continue;
			}

			const [tempProduct, categoryExists] = await Promise.all([
				TempMetrcProductModel.findById({ _id: productTempId }),
				CategoryModel.exists({ _id: categoryId })
			]);

			if (!tempProduct) {
				invalidProducts.push({ productTempId, categoryId, reason: 'Temp product not found' });
				continue;
			}

			if (!categoryExists) {
				invalidProducts.push({ productTempId, categoryId, reason: 'Invalid categoryId' });
				continue;
			}

			// Destructure to remove _id from product
			const { _id, ...cleanProduct } = tempProduct.toObject();

			// Remove _id from each variant if exists
			if (Array.isArray(cleanProduct.variants)) {
				cleanProduct.variants = cleanProduct.variants.map(({ _id, ...variant }) => variant);
			}

			cleanProduct.category = categoryId;

			const storedProduct = await CannabisProductModel.create(cleanProduct);
			await TempMetrcProductModel.findByIdAndDelete(productTempId);

			storedProducts.push(storedProduct);
		}

		return res.status(200).json({
			message: 'Store process completed.',
			storedProducts,
			invalidProducts
		});
	} catch (error) {
		console.error('storeProductAPI error:', error);
		return res.status(500).json({ message: 'Internal server error.' });
	}
};
export const productImportScheduler = async () => {
	try {
		console.log('Scheduler started: Fetching all vendor settings');

		// 1️⃣ Fetch all vendor API keys
		const allVendorApiKeys = await metrcVendorMerchantAccountSettingModel.find({});
		if (!allVendorApiKeys?.length) {
			console.log('No vendor API Keys found.');
		}

		// 2️⃣ Loop over each vendor
		for (const vendorApiKey of allVendorApiKeys) {
			const vendorId = vendorApiKey?.user;
			const licenseNumber = vendorApiKey?.licenseNumber;
			const state = vendorApiKey?.metrcVendor?.state;

			console.log(`Processing vendor ${vendorId}...`);

			try {
				// Load category mapping
				const categoryMappings = await TempMergingMetrcAndDroppzCategoryModel.find({
					$or: [{ vendor: vendorId }, { createdBy: 'admin' }]
				});

				if (categoryMappings.length < 1) {
					console.warn(`Vendor ${vendorId}: No category mappings. Skipping.`);
					continue;
				}

				// Fetch active packages
				const allActivePackages = [];
				const allPackageId = new Set();
				const seenItemIds = new Set();
				let page = 1;
				let fetched = [];

				do {
					fetched = await fetchMETRCData(
						vendorId,
						`packages/v2/active?licenseNumber=${licenseNumber}&lastModifiedStart=2021-01-01&lastModifiedEnd=2030-01-01&pageNumber=${page}&pageSize=20`,
						state
					);

					if (fetched?.length) {
						for (const pkg of fetched) {
							const packageId = pkg.Id;
							const itemId = pkg?.Item?.Id;

							if (!allPackageId.has(packageId) && !seenItemIds.has(itemId)) {
								if (!pkg?.IsTestingSample) {
									allPackageId.add(packageId);
									if (itemId) seenItemIds.add(itemId);
									allActivePackages.push(pkg);
								}
							}
						}
						page++;
					}
				} while (fetched?.length === 20);

				// Fetch incoming transfers
				const allIncomingTransfers = [];
				const seenDeliveryIds = new Set();
				page = 1;

				do {
					const fetchedTransfers = await fetchMETRCData(
						vendorId,
						`transfers/v2/incoming?licenseNumber=${licenseNumber}&lastModifiedStart=2021-01-01&lastModifiedEnd=2030-01-01&pageNumber=${page}&pageSize=20`,
						state
					);

					if (fetchedTransfers?.length) {
						for (const transfer of fetchedTransfers) {
							const deliveryId = transfer?.DeliveryId;
							if (deliveryId && !seenDeliveryIds.has(deliveryId)) {
								seenDeliveryIds.add(deliveryId);
								allIncomingTransfers.push({
									DeliveryId: deliveryId,
									ReceivedPackageCount: transfer?.ReceivedPackageCount || 0
								});
							}
						}
						page++;
					}
				} while (fetchedTransfers?.length === 20);

				// Build packageId to delivery price map
				const packageToDeliveryMap = {};

				for (const transfer of allIncomingTransfers) {
					const deliveryId = transfer?.DeliveryId;
					if (!deliveryId) continue;

					const wholesalePackages = await fetchMETRCData(vendorId, `transfers/v2/deliveries/${deliveryId}/packages/wholesale`, state);

					let allReceivedPackages = [];
					let pageInner = 1;
					let fetchedPage;

					do {
						fetchedPage = await fetchMETRCData(vendorId, `transfers/v2/deliveries/${deliveryId}/packages?pageNumber=${pageInner}&pageSize=20`, state);
						if (Array.isArray(fetchedPage)) {
							allReceivedPackages.push(...fetchedPage);
						}
						pageInner++;
					} while (Array.isArray(fetchedPage) && fetchedPage.length === 20);

					(wholesalePackages || []).forEach((pkg) => {
						const receivedMatch = allReceivedPackages.find((rpkg) => rpkg.PackageId === pkg.PackageId);
						const receivedCount = receivedMatch?.ReceivedQuantity ?? 1;

						if (!packageToDeliveryMap[pkg.PackageId]) {
							packageToDeliveryMap[pkg.PackageId] = {
								ReceiverWholesalePrice: pkg.ReceiverWholesalePrice,
								ReceivedPackageCount: receivedCount,
								deliveryId
							};
						}
					});
				}

				const shopCategory = await ShopCategoryModel.findOne({ label: 'cannabis' });
				const feesAndTaxes = await TaxAndFeesModel.findOne({ vendor: vendorId });

				// Format final products
				const formattedData = allActivePackages
					.map((pkg) => {
						const pricingInfo = packageToDeliveryMap[pkg.Id];
						const rawWholesale = pricingInfo ? pricingInfo.ReceiverWholesalePrice : 0;
						const receivedCount = pricingInfo ? pricingInfo.ReceivedPackageCount : 1;
						const exactWholesale = rawWholesale != null ? parseFloat((rawWholesale / receivedCount).toFixed(2)) : null;
						if (exactWholesale === null || exactWholesale < 0.25) {
							return null;
						}
						const menuPrice = parseFloat((exactWholesale * feesAndTaxes?.multiplier).toFixed(2));
						const processingFee = parseFloat((menuPrice * (feesAndTaxes?.processingFee / 100)).toFixed(2));
						const droppzPrice = parseFloat((menuPrice + processingFee).toFixed(2));

						const stateSalesTax = parseFloat((droppzPrice * (feesAndTaxes?.stateSaleTax / 100)).toFixed(2));
						const afterSalesTax = droppzPrice - stateSalesTax;
						const stateExciseTax = parseFloat((afterSalesTax * (feesAndTaxes?.stateExciseTax / 100)).toFixed(2));
						const afterExciseTax = afterSalesTax - stateExciseTax;
						const localExciseTax = parseFloat((afterExciseTax * (feesAndTaxes?.localExciseTex / 100)).toFixed(2));
						const totalTax = parseFloat((stateSalesTax + stateExciseTax + localExciseTax).toFixed(2));

						const storeProfit = parseFloat((droppzPrice - processingFee - totalTax).toFixed(2));
						const profitMargin = parseFloat(((storeProfit / 100) * 100).toFixed(2));

						const images = (pkg.Item?.ProductImages || []).map((img) => img.Url || img);
						const metrcCategory = pkg.Item?.ProductCategoryType || 'Uncategorized';
						const droppzCategoryEntry = categoryMappings.find((item) => item.metrcCategory === metrcCategory);

						return {
							metrcId: pkg.Item.Id,
							packageId: pkg.Id,
							deliveryId: pricingInfo?.deliveryId,
							temporaryTestData: {
								receiverWholesalePrice: rawWholesale,
								ReceivedPackageCount: receivedCount
							},
							name: pkg.Item?.Name || 'Unknown Product',
							description: pkg.Item?.Description || pkg.Note || 'No description available.',
							category: droppzCategoryEntry?.droppzCategory?._id || null,
							shopCategory: shopCategory?._id || null,
							metrcCategory,
							vendor: vendorId,
							tags: [metrcCategory, pkg.Item?.StrainName, 'organic'].filter(Boolean),
							variants: [
								{
									title: pkg.Item?.Name || 'Variant',
									sku: pkg.Label || '',
									wholesale: exactWholesale,
									menuPrice,
									processingFee,
									price: droppzPrice,
									stateSalesTax,
									stateExciseTax,
									localExciseTax,
									totalTax,
									storeProfit,
									profitMargin,
									inventory: {
										quantity: pkg.Quantity || 0,
										policy: 'continue',
										management: 'metrc'
									},
									weight: {
										value: pkg?.Item?.UnitWeight,
										unit: pkg.Item?.UnitWeightUnitOfMeasureName
									},
									barcode: pkg.Label || ''
								}
							],
							images
						};
					})
					.filter(Boolean);

				const validData = formattedData.filter(
					(product) =>
						product.name &&
						product.category &&
						product.shopCategory &&
						product.variants?.length > 0 &&
						product.variants[0].price &&
						product.variants[0].sku &&
						product.vendor
				);

				const invalidData = formattedData.filter(
					(product) => !validData.includes(product) && (product.variants?.[0]?.wholesale == null || product.variants[0].wholesale < 0.25)
				);

				if (validData.length === 0) {
					console.warn(`Vendor ${vendorId}: No valid products found.`);
					continue;
				}

				for (const product of validData) {
					if (!product._id) {
						product._id = await ensureUniqueProductId();
					}
					if (product.variants && Array.isArray(product.variants)) {
						product.variants.forEach((variant) => {
							if (!variant.variantId) {
								variant.variantId = generateUniqueId();
							}
						});
					}
				}

				const bulkOps = validData.map((product) => {
					const { _id, ...updateData } = product;
					return {
						updateOne: {
							filter: { metrcId: product.metrcId, vendor: product.vendor },
							update: {
								$set: updateData,
								$setOnInsert: { _id }
							},
							upsert: true
						}
					};
				});

				const invalidBulkOps = invalidData.map((product) => {
					const { _id, ...updateData } = product;
					return {
						updateOne: {
							filter: { metrcId: product.metrcId, vendor: product.vendor },
							update: {
								$set: updateData,
								$setOnInsert: { _id }
							},
							upsert: true
						}
					};
				});

				await CannabisProductModel.bulkWrite(bulkOps);
				await TempMetrcProductModel.bulkWrite(invalidBulkOps);

				console.log(`Vendor ${vendorId}: Imported ${validData.length}, Skipped ${invalidData.length}`);
			} catch (errVendor) {
				console.error(`Vendor ${vendorId}: Import error`, errVendor);
			}
		}
	} catch (err) {
		console.error('Scheduler error:', err);
	}
};
