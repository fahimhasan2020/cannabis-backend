import * as apiResponse from '../helpers/apiResponse.js';
import Obj from 'mongoose';
import { logger } from '../helpers/logger.js';
import { ProductModel } from '../models/ProductModel.js';
import { ShopCategoryModel } from '../models/ShopCategoryModel.js';
// import { ProductTypeModel } from '../models/ProductType.js';
import { UserModel } from '../models/UserModel.js';
import { SaveProductModel } from '../models/SaveProductModel.js';
import { CategoryModel } from '../models/CategoryModel.js';
import { CannabisProductModel } from '../models/CannabisProduct.js';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
import { SeedProductModel } from '../models/SeedProduct.js';
import { uploadFile } from '../helpers/upload.js';
import mongoose from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
//new
const fetchProducts = async (storeId, keyword, page_size, skip) => {
	const productModels = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];

	const productPromises = productModels.map(async (model) => {
		try {
			const pipeline = [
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
				{
					$lookup: {
						from: 'users',
						localField: 'vendor',
						foreignField: '_id',
						let: {
							vendor: '$vendor'
						},
						pipeline: [
							{
								$match: {
									$expr: { $and: [{ $eq: ['$_id', '$$vendor'] }] }
								}
							},
							{
								$project: {
									verification: 0,
									password: 0,
									accessories: 0,
									cannabis: 0,
									seed: 0,
									_id: 0
								}
							}
						],
						as: 'vendorData'
					}
				},
				{ $unwind: { path: '$vendorData', preserveNullAndEmptyArrays: true } },
				{ $sort: { createdAt: -1 } },
				{
					$addFields: {
						price: { $toString: { $arrayElemAt: ['$variants.price', 0] } },
						_id: { $toString: '$_id' },
						quantity: { $toString: { $arrayElemAt: ['$variants.inventory.quantity', 0] } },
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
						'vendor': new ObjectId(storeId),
						'status': 'active',
						'category.status': 'active',
						...(keyword && {
							$or: [
								{ name: { $regex: keyword, $options: 'i' } },
								{ description: { $regex: keyword, $options: 'i' } },
								{ sku: { $regex: keyword, $options: 'i' } },
								{ price: { $regex: keyword, $options: 'i' } },
								{ quantity: { $regex: keyword, $options: 'i' } },
								{ productId: { $regex: keyword, $options: 'i' } },
								{ 'category.name': { $regex: keyword, $options: 'i' } },
								{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
								{ sale: { $regex: keyword, $options: 'i' } },
								{ thc: { $regex: keyword, $options: 'i' } }
							]
						})
					}
				},
				{
					$project: {
						vendor: 0
					}
				},
				{
					$facet: {
						products: [{ $skip: skip }, { $limit: page_size }],
						totalCount: [{ $count: 'count' }]
					}
				}
			];

			const [result] = await model.aggregate(pipeline);

			const products = result?.products || [];
			const totalCount = result?.totalCount[0]?.count || 0;

			console.log(`Fetched ${products.length} products for model: ${model.modelName}`);

			return { products, totalCount };
		} catch (error) {
			logger.error(`Error in query for model ${model.modelName}:`, error);
			return { products: [], totalCount: 0 };
		}
	});

	const productResults = await Promise.all(productPromises);

	// Flatten results into one array and sum up total count
	const allProducts = productResults.flatMap((res) => res.products);
	const totalCount = productResults.reduce((sum, res) => sum + res.totalCount, 0);

	return { products: allProducts, totalCount };
};

export const storeWiseProduct = async (req, res) => {
	try {
		const page_size = parseInt(req.query.per_page) || 10;
		const page_number = parseInt(req.query.page_number) || 1;
		const keyword = req.query.keyword ? req.query.keyword.trim() : '';
		const storeId = req.query.storeId;

		// Validate storeId
		if (!ObjectId.isValid(storeId)) {
			return apiResponse.ErrorResponse(res, 'Invalid Store Id');
		}

		const skip = (page_number - 1) * page_size;

		// Fetch products from all models
		const { products, totalCount } = await fetchProducts(storeId, keyword, page_size, skip);

		// Response
		return apiResponse.successResponseWithData(res, 'Products fetched successfully', {
			products,
			totalDoc: totalCount
		});
	} catch (error) {
		logger.error('Error fetching store wise products:', error);
		return apiResponse.ErrorResponse(res, 'Internal Server Error');
	}
};
const fetchProductsWithPrice = async (storeId, keyword, page_size, skip, price, excludeProducts) => {
	const productModels = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];

	const productPromises = productModels.map(async (model) => {
		try {
			const pipeline = [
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
				{
					$lookup: {
						from: 'users',
						localField: 'vendor',
						foreignField: '_id',
						let: {
							vendor: '$vendor'
						},
						pipeline: [
							{
								$match: {
									$expr: { $and: [{ $eq: ['$_id', '$$vendor'] }] }
								}
							},
							{
								$project: {
									verification: 0,
									password: 0,
									accessories: 0,
									cannabis: 0,
									seed: 0,
									_id: 0
								}
							}
						],
						as: 'vendorData'
					}
				},
				{ $unwind: { path: '$vendorData', preserveNullAndEmptyArrays: true } },
				{ $sort: { createdAt: -1 } },
				{
					$addFields: {
						_id: { $toString: '$_id' },
						quantity: { $toString: { $arrayElemAt: ['$variants.inventory.quantity', 0] } },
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
						vendor: new ObjectId(storeId),
						variants: { $elemMatch: { price: Number(price) } }, // Corrected price filter
						...(keyword && { $or: [{ name: { $regex: keyword, $options: 'i' } }] }),
						...(excludeProducts?.length && { _id: { $nin: excludeProducts } })
					}
				},
				{
					$project: {
						vendor: 0
					}
				},
				{
					$facet: {
						products: [{ $skip: skip }, { $limit: page_size }],
						totalCount: [{ $count: 'count' }]
					}
				}
			];

			const [result] = await model.aggregate(pipeline);

			const products = result?.products || [];
			const totalCount = result?.totalCount[0]?.count || 0;

			console.log(`Fetched ${products.length} products for model: ${model.modelName}`);

			return { products, totalCount };
		} catch (error) {
			logger.error(`Error in query for model ${model.modelName}:`, error);
			return { products: [], totalCount: 0 };
		}
	});

	const productResults = await Promise.all(productPromises);

	// Flatten results into one array and sum up total count
	const allProducts = productResults.flatMap((res) => res.products);
	const totalCount = productResults.reduce((sum, res) => sum + res.totalCount, 0);

	return { products: allProducts, totalCount };
};
export const storeWiseProductWithPrice = async (req, res) => {
	try {
		const page_size = parseInt(req.query.per_page) || 10;
		const page_number = parseInt(req.query.page_number) || 1;
		const keyword = req.query.keyword ? req.query.keyword.trim() : '';

		const price = req.query.price;
		const excludeProducts = req.body.excludeProducts || [];
		if (!price) {
			return apiResponse.ErrorResponse(res, 'Price is required');
		}

		const skip = (page_number - 1) * page_size;

		// Fetch products from all models
		const { products, totalCount } = await fetchProductsWithPrice(req?.user?.id, keyword, page_size, skip, price, excludeProducts);

		// Response
		return apiResponse.successResponseWithData(res, 'Products fetched successfully', {
			products,
			totalDoc: totalCount
		});
	} catch (error) {
		logger.error('Error fetching store wise products:', error);
		return apiResponse.ErrorResponse(res, 'Internal Server Error');
	}
};
export const productDetails = async (req, res) => {
	try {
		const { id } = req.params;

		const models = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];
		let product = null;

		for (const model of models) {
			product = await model.findOne({ _id: id });
			if (product) break;
		}

		if (!product) {
			return apiResponse.successResponseWithData(res, 'Product is not found');
		}

		return apiResponse.successResponseWithData(res, 'Product Data Get Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const checkProductExists = async (productId) => {
	const productModels = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];

	const productPromises = productModels.map(async (model) => {
		try {
			const product = await model.findOne({ _id: productId, status: 'active' });
			// if (product?.category?.status === 'inactive') {
			// 	return false;
			// }
			return !!product; // Return true if found, false otherwise
		} catch (error) {
			logger.error(`Error in query for model ${model.modelName}:`, error);
			return false;
		}
	});

	const productResults = await Promise.all(productPromises);

	return productResults.some((exists) => exists); // True if any product exists
};
export const saveProduct = async (req, res) => {
	try {
		const { productId } = req.body;

		const productIdCheck = await checkProductExists(productId);
		if (!productIdCheck) {
			return apiResponse.notFoundResponse(res, 'Product is not found.');
		}
		const insertVal = { customerId: req.user.id, productId };
		const product = await new SaveProductModel(insertVal).save();

		return apiResponse.successResponseWithData(res, 'Product Save Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const saveProductList = async (req, res) => {
	try {
		const savedProducts = await SaveProductModel.find({
			customerId: new ObjectId(req.user.id)
		});

		if (!savedProducts.length) {
			return apiResponse.successResponseWithData(res, 'No Saved products found', []);
		}

		const productIds = savedProducts.map((saved) => saved.productId);

		const productModels = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];

		// Find products in all three models
		const productPromises = productModels.map((model) => model.find({ _id: { $in: productIds } }));

		const productResults = await Promise.all(productPromises);

		// Combine product data with favorite details
		const allProducts = productResults.flat().map((product) => {
			const savedProductInfo = savedProducts.find((saved) => saved.productId.toString() === product._id.toString());
			return {
				...product.toObject(),
				favoriteId: savedProductInfo?._id,
				addedAt: savedProductInfo?.createdAt // Add any favorite-specific info if needed
			};
		});

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', allProducts);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const deleteSaveProduct = async (req, res) => {
	try {
		const { id } = req.params;

		const product = await SaveProductModel.findOneAndDelete({ productId: id, customerId: req.user.id });
		if (!product) {
			return apiResponse.notFoundResponse(res, 'Save product is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Delete Successfully!');
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

const categoriesWithProductsStore = async (storeId, page_size, page_number) => {
	const store = await UserModel.findById(storeId);
	if (!store) throw new Error('Store not found');

	const performingRole = store?.performingRole;
	const shopCategories = await ShopCategoryModel.findOne({ label: performingRole }).populate('_id');
	if (!shopCategories) return { totalDoc: 0, data: [] };
	let totalDoc = 0;

	if (store?.performingRole === 'cannabis') {
		const uniqueCategories = await CannabisProductModel.aggregate([
			{ $match: { vendor: new ObjectId(storeId) } },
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
			{ $group: { _id: '$category._id' } }
		]);

		totalDoc = uniqueCategories.length;
	} else if (store?.performingRole === 'accessories') {
		const uniqueCategories = await AccessoriesProductModel.aggregate([
			{ $match: { vendor: new ObjectId(storeId) } },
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
			{ $group: { _id: '$category._id' } }
		]);

		totalDoc = uniqueCategories.length;
	} else if (store?.performingRole === 'seeds') {
		const uniqueCategories = await SeedProductModel.aggregate([
			// corrected model to reflect seeds
			{ $match: { vendor: new ObjectId(storeId) } },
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
			{ $group: { _id: '$category._id' } }
		]);

		totalDoc = uniqueCategories.length;
	}

	let collectedData = [];
	let currentPage = page_number;

	while (collectedData.length < page_size) {
		const skip = (currentPage - 1) * page_size;
		// const categories = await CategoryModel.find({ shopCategory: shopCategories?._id }).skip(skip).limit(page_size);
		const categories = await CategoryModel.find({ status: 'active' }).skip(skip).limit(page_size);
		if (!categories.length) break;
		const filteredData = await Promise.all(
			categories.map(async (category) => {
				let products = [];
				if (store?.performingRole === 'cannabis') {
					products = await CannabisProductModel.find({ category: category._id, vendor: storeId, status: 'active' }).limit(5);
				} else if (store?.performingRole === 'accessories') {
					products = await AccessoriesProductModel.find({
						category: new ObjectId(category._id),
						vendor: new ObjectId(storeId),
						status: 'active'
					}).limit(5);
				} else if (store?.performingRole === 'seeds') {
					products = await SeedProductModel.find({ category: category._id, vendor: storeId, status: 'active' }).limit(5);
				}

				if (products.length > 0) {
					return { categoryName: category.name, shopCategoryName: category?.shopCategory?.name, products };
				}
				return null;
			})
		);

		collectedData = [...collectedData, ...filteredData.filter(Boolean)];
		if (collectedData.length >= page_size) break;
		currentPage++;
	}

	return { totalDoc, categories: collectedData };
};

export const getCategoriesWithProductsStore = async (req, res) => {
	try {
		const page_size = parseInt(req.query.per_page) || 10;
		const page_number = parseInt(req.query.page_number) || 1;
		const storeId = req.query.storeId;
		if (!ObjectId.isValid(storeId)) {
			return apiResponse.ErrorResponse(res, 'Shop Category Id is invalid.');
		}
		const response = await categoriesWithProductsStore(storeId, page_size, page_number);
		return apiResponse.successResponseWithData(res, 'Category with Product get successfully', response);
	} catch (error) {
		logger.error(error);
		return apiResponse.ErrorResponse(res, error);
	}
};
export const getNearbyProducts = async (req, res) => {
	try {
		const { type, latitude, longitude, requiredDistance, keyword = '', page_number = 1, page_size = 10, storeId } = req.query;

		if (!type || !latitude || !longitude || !requiredDistance) {
			return apiResponse.ErrorResponse(res, 'Missing required parameters.');
		}

		const lat = parseFloat(latitude);
		const lon = parseFloat(longitude);
		const distanceLimit = parseFloat(requiredDistance);
		const currentPage = parseInt(page_number);
		const perPage = parseInt(page_size);

		// Determine Product Model based on type
		let ProductModel;
		switch (type.toLowerCase()) {
			case 'cannabis':
				ProductModel = CannabisProductModel;
				break;
			case 'accessories':
				ProductModel = AccessoriesProductModel;
				break;
			case 'seeds':
				ProductModel = SeedProductModel;
				break;
			default:
				return apiResponse.ErrorResponse(res, 'Invalid product type.');
		}

		// Step 1: Fetch all vendors of the given type
		let vendors = [];

		if (storeId) {
			const store = await UserModel.findById(storeId).lean();
			if (!store) {
				return apiResponse.successResponseWithData(res, 'Products fetched successfully.', {
					products: [],
					totalDoc: 0
				});
			}
			vendors = [store];
		} else {
			vendors = await UserModel.find({
				performingRole: { $in: ['cannabis', 'accessories', 'seeds'] }
			}).lean();
		}

		let finalVendorIds = [];

		if (type.toLowerCase() === 'cannabis') {
			finalVendorIds = vendors
				.filter((vendor) => {
					const addr = vendor.businessAddress?.google;
					if (!addr || addr.latitude == null || addr.longitude == null) return false;
					const dist = haversineDistance(lat, lon, addr.latitude, addr.longitude);
					return dist <= distanceLimit;
				})
				.map((v) => v._id.toString());
		} else {
			const vendorIdSet = new Set();

			for (const vendor of vendors) {
				const storeType = vendor.storeType?.toLowerCase();
				const address = vendor.businessAddress?.google;

				if ((storeType === 'local' || storeType === 'hybrid') && address?.latitude != null && address?.longitude != null) {
					const dist = haversineDistance(lat, lon, address.latitude, address.longitude);
					if (dist <= distanceLimit) {
						vendorIdSet.add(vendor._id.toString());
					}
				}

				if (storeType === 'online' || storeType === 'hybrid') {
					vendorIdSet.add(vendor._id.toString());
				}
			}

			finalVendorIds = Array.from(vendorIdSet);
		}

		if (!finalVendorIds.length) {
			return apiResponse.successResponseWithData(res, 'Products fetched successfully.', {
				products: [],
				totalDoc: 0
				// page_number: currentPage,
				// page_size: perPage,
				// total_pages: 0
			});
		}

		// Step 2: Query products
		let allProducts = await ProductModel.find({
			vendor: { $in: finalVendorIds },
			name: { $regex: keyword, $options: 'i' },
			status: 'active'
		})
			.sort({ createdAt: -1 })
			.populate({
				path: 'category',
				match: { status: 'active' },
				select: ' _id name label status '
			})
			.populate({
				path: 'vendor',
				select: 'email _id fullName performingRole businessName businessAddress storeType'
			})
			.populate({
				path: 'shopCategory', // Add this block
				select: 'name _id isVisibleOnCustomerBottomNavigation status label updatedAt icon' // Adjust fields as needed
			})
			.lean();

		// 🔍 Filter out products with null category (inactive or missing)
		allProducts = allProducts.filter((product) => product.category !== null);
		// Step 3: Sort by vendor.businessName then product name
		allProducts = allProducts.sort((a, b) => {
			const nameA = a.vendor?.businessName || '';
			const nameB = b.vendor?.businessName || '';
			const vendorCompare = nameA.localeCompare(nameB);
			if (vendorCompare !== 0) return vendorCompare;

			return a.name.localeCompare(b.name);
		});

		// Step 4: Pagination
		const startIndex = (currentPage - 1) * perPage;
		const paginatedProducts = allProducts.slice(startIndex, startIndex + perPage);

		// Step 5: Response
		return apiResponse.successResponseWithData(res, 'Products fetched successfully.', {
			products: paginatedProducts,
			totalDoc: allProducts.length
			// page_number: currentPage,
			// page_size: perPage,
			// total_pages: Math.ceil(allProducts.length / perPage)
		});
	} catch (error) {
		logger.error('Error fetching nearby products:', error);
		return apiResponse.ErrorResponse(res, 'Error fetching nearby products');
	}
};
// export const backup_getVendorSearchByDistance = async (req, res) => {
// 	try {
// 		const {keyword, type, latitude, longitude, page_number = 1, page_size = 10, radiusInMiles = 10 } = req.query;

// 		if (!latitude || !longitude) {
// 			return apiResponse.ErrorResponse(res, 'Missing required parameters.');
// 		}

// 		let performingRole = ['cannabis', 'accessories', 'seeds', 'authorization'];
// 		if (type) {
// 			performingRole = [type.toLowerCase()];
// 		}

// 		const page = parseInt(page_number, 10) || 1;
// 		const limit = parseInt(page_size, 10) || 10;
// 		const skip = (page - 1) * limit;
// 		const referenceLat = parseFloat(latitude);
// 		const referenceLng = parseFloat(longitude);
// 		const radiusInMeters = parseFloat(radiusInMiles) * 1609.34;
// 		const keywordString = keyword ? { businessName: { $regex: keyword, $options: 'i' } } : {};
// 		// Convert radius to radians for spherical distance calculation
// 		// const radiusInRadians = radiusInMeters / 6378137; // Earth's radius in meters

// 		const vendors = await UserModel.aggregate([
// 			{
// 				$match: {
// 					'performingRole': { $in: performingRole },
// 					...keywordString,
// 					'businessAddress.google.latitude': { $exists: true, $ne: null },
// 					'businessAddress.google.longitude': { $exists: true, $ne: null }
// 				}
// 			},
// 			{
// 				$addFields: {
// 					lat: { $toDouble: '$businessAddress.google.latitude' },
// 					lng: { $toDouble: '$businessAddress.google.longitude' },
// 					distance: {
// 						$let: {
// 							vars: {
// 								lat1: { $degreesToRadians: referenceLat },
// 								lng1: { $degreesToRadians: referenceLng },
// 								lat2: { $degreesToRadians: { $toDouble: '$businessAddress.google.latitude' } },
// 								lng2: { $degreesToRadians: { $toDouble: '$businessAddress.google.longitude' } }
// 							},
// 							in: {
// 								$multiply: [
// 									6378137, // Earth's radius in meters
// 									{
// 										$acos: {
// 											$add: [
// 												{ $multiply: [{ $cos: '$$lat1' }, { $cos: '$$lat2' }, { $cos: { $subtract: ['$$lng1', '$$lng2'] } }] },
// 												{ $multiply: [{ $sin: '$$lat1' }, { $sin: '$$lat2' }] }
// 											]
// 										}
// 									}
// 								]
// 							}
// 						}
// 					}
// 				}
// 			},
// 			{
// 				$match: {
// 					distance: { $lte: radiusInMeters }
// 				}
// 			},
// 			{ $sort: { distance: 1 } },
// 			{ $skip: skip },
// 			{ $limit: limit },
// 			{
// 				$project: {
// 					distance: 1,
// 					fullName: 1,
// 					businessName: 1,
// 					businessAddress: 1,
// 					performingRole: 1,
// 					role: 1,
// 					email: 1,
// 					phone: 1,
// 					balance: 1,
// 					status: 1,
// 					isChangePasswordRequired: 1,
// 					termsAndCondition: 1,
// 					createdAt: 1,
// 					updatedAt: 1,
// 					totalDeliver: 1,
// 					totalPickup: 1,
// 					formattedAddress: 1,
// 					isAeropaySetup: 1
// 				}
// 			}
// 		]);
// 		vendors.map((vendor) => {
// 			//meter to miles
// 			vendor.distance = (vendor.distance * 0.000621371).toFixed(2);
// 			return vendor;
// 		});
// 		// For total count (need a separate aggregation without skip/limit)
// 		const countResult = await UserModel.aggregate([
// 			{
// 				$match: {
// 					'performingRole': { $in: performingRole },
// 					...keywordString,
// 					'businessAddress.google.latitude': { $exists: true, $ne: null },
// 					'businessAddress.google.longitude': { $exists: true, $ne: null }
// 				}
// 			},
// 			{
// 				$addFields: {
// 					// Same distance calculation as above
// 					distance: {
// 						$let: {
// 							vars: {
// 								lat1: { $degreesToRadians: referenceLat },
// 								lng1: { $degreesToRadians: referenceLng },
// 								lat2: { $degreesToRadians: { $toDouble: '$businessAddress.google.latitude' } },
// 								lng2: { $degreesToRadians: { $toDouble: '$businessAddress.google.longitude' } }
// 							},
// 							in: {
// 								$multiply: [
// 									6378137,
// 									{
// 										$acos: {
// 											$add: [
// 												{ $multiply: [{ $cos: '$$lat1' }, { $cos: '$$lat2' }, { $cos: { $subtract: ['$$lng1', '$$lng2'] } }] },
// 												{ $multiply: [{ $sin: '$$lat1' }, { $sin: '$$lat2' }] }
// 											]
// 										}
// 									}
// 								]
// 							}
// 						}
// 					}
// 				}
// 			},
// 			{
// 				$match: {
// 					distance: { $lte: radiusInMeters }
// 				}
// 			},
// 			{ $count: 'total' }
// 		]);

// 		const totalVendors = countResult[0]?.total || 0;

// 		// Rest of your code to enhance with products...
// 		const vendorsWithProducts = await Promise.all(
// 			vendors.map(async (vendor) => {
// 				let products = [];
// 				if (vendor.performingRole === 'cannabis') {
// 					products = await CannabisProductModel.find({ vendor: vendor._id, status: 'active' }).limit(5).sort({ createdAt: -1 }).lean();
// 				}
// 				if (vendor.performingRole === 'accessories') {
// 					products = await AccessoriesProductModel.find({ vendor: vendor._id, status: 'active' }).limit(5).sort({ createdAt: -1 }).lean();
// 				}
// 				if (vendor.performingRole === 'seeds') {
// 					products = await SeedProductModel.find({ vendor: vendor._id, status: 'active' }).limit(5).sort({ createdAt: -1 }).lean();
// 				}
// 				return {
// 					...vendor,
// 					products
// 				};
// 			})
// 		);

// 		return apiResponse.successResponseWithData(res, 'Vendors fetched successfully.', {
// 			vendors: vendorsWithProducts,
// 			totalDoc: totalVendors
// 		});
// 	} catch (error) {
// 		logger.error('Error fetching nearby products:', error);
// 		return apiResponse.ErrorResponse(res, 'Error fetching nearby products');
// 	}
// };
export const getBrandList = async (req, res) => {
    try {
        // Extract query parameters
		const {keyword, page_number = 1, page_size = 10 } = req.query;
        const pageNumber = parseInt(page_number);
        const limitNumber = parseInt(page_size);
        const skip = (pageNumber - 1) * limitNumber;
		const search = keyword;

        // Get all brand lists
        const AccessoriesBrandList = await AccessoriesProductModel.distinct('brandName').lean();
        const CannabisBrandList = await CannabisProductModel.distinct('brandName').lean();
        const SeedBrandList = await SeedProductModel.distinct('brandName').lean();

        // Merge, deduplicate, and transform to array of objects
        const allBrands = [...new Set([
            ...AccessoriesBrandList,
            ...CannabisBrandList,
            ...SeedBrandList
        ].filter(brand => brand))] // Remove any null/undefined values
        .map(brand => ({ name: brand })); // Transform to object format

        // Apply search filter if provided
        const filteredBrands = search 
            ? allBrands.filter(brand => 
                brand.name.toLowerCase().includes(search.toLowerCase()))
            : allBrands;

        // Sort alphabetically by name
        filteredBrands.sort((a, b) => a.name.localeCompare(b.name));

        // Apply pagination
        const paginatedBrands = filteredBrands.slice(skip, skip + limitNumber);
        const totalBrands = filteredBrands.length;
       

        return apiResponse.successResponseWithData(res, 'Brand list fetched successfully.', {
            brands: paginatedBrands,
            totalDoc: totalBrands,
        });
    } catch (error) {
        logger.error('Error fetching brand list:', error);
        return apiResponse.ErrorResponse(res, 'Error fetching brand list');
    }
};
export const getVendorSearchByDistance = async (req, res) => {
	try {
		const { keyword, type, latitude, longitude, page_number = 1, page_size = 10, radiusInMiles = 10 } = req.query;

		if (!latitude || !longitude) {
			return apiResponse.ErrorResponse(res, 'Missing required parameters.');
		}

		let performingRole = ['cannabis', 'accessories', 'seeds', 'authorization'];
		if (type) {
			performingRole = [type.toLowerCase()];
		}

		const page = parseInt(page_number, 10) || 1;
		const limit = parseInt(page_size, 10) || 10;
		const skip = (page - 1) * limit;
		const referenceLat = parseFloat(latitude);
		const referenceLng = parseFloat(longitude);
		const radiusInMeters = parseFloat(radiusInMiles) * 1609.34;
		const keywordString = keyword ? { businessName: { $regex: keyword, $options: 'i' } } : {};

		// First get all vendors within the radius
		const vendors = await UserModel.aggregate([
			{
				$match: {
					'performingRole': { $in: performingRole },
					...keywordString,
					'businessAddress.google.latitude': { $exists: true, $ne: null },
					'businessAddress.google.longitude': { $exists: true, $ne: null }
				}
			},
			{
				$addFields: {
					lat: { $toDouble: '$businessAddress.google.latitude' },
					lng: { $toDouble: '$businessAddress.google.longitude' },
					distance: {
						$let: {
							vars: {
								lat1: { $degreesToRadians: referenceLat },
								lng1: { $degreesToRadians: referenceLng },
								lat2: { $degreesToRadians: { $toDouble: '$businessAddress.google.latitude' } },
								lng2: { $degreesToRadians: { $toDouble: '$businessAddress.google.longitude' } }
							},
							in: {
								$multiply: [
									6378137,
									{
										$acos: {
											$add: [
												{ $multiply: [{ $cos: '$$lat1' }, { $cos: '$$lat2' }, { $cos: { $subtract: ['$$lng1', '$$lng2'] } }] },
												{ $multiply: [{ $sin: '$$lat1' }, { $sin: '$$lat2' }] }
											]
										}
									}
								]
							}
						}
					}
				}
			},
			{
				$match: {
					distance: { $lte: radiusInMeters }
				}
			},
			{ $sort: { distance: 1 } },
			{
				$project: {
					_id: 1,
					distance: 1,
					fullName: 1,
					businessName: 1,
					businessAddress: 1,
					performingRole: 1,
					role: 1,
					email: 1,
					phone: 1,
					balance: 1,
					status: 1,
					isChangePasswordRequired: 1,
					termsAndCondition: 1,
					createdAt: 1,
					updatedAt: 1,
					totalDeliver: 1,
					totalPickup: 1,
					formattedAddress: 1,
					isAeropaySetup: 1
				}
			}
		]);

		// Convert distance to miles
		vendors.forEach((vendor) => {
			vendor.distance = (vendor.distance * 0.000621371).toFixed(2);
		});

		// Filter vendors to only those with products
		const vendorsWithProducts = await Promise.all(
			vendors.map(async (vendor) => {
				let products = [];
				let hasProducts = false;

				if (vendor.performingRole === 'cannabis') {
					products = await CannabisProductModel.find({ vendor: vendor._id, status: 'active' }).limit(5).sort({ createdAt: -1 }).lean();
					hasProducts = products.length > 0;
				} else if (vendor.performingRole === 'accessories') {
					products = await AccessoriesProductModel.find({ vendor: vendor._id, status: 'active' }).limit(5).sort({ createdAt: -1 }).lean();
					hasProducts = products.length > 0;
				} else if (vendor.performingRole === 'seeds') {
					products = await SeedProductModel.find({ vendor: vendor._id, status: 'active' }).limit(5).sort({ createdAt: -1 }).lean();
					hasProducts = products.length > 0;
				}
				// For authorization or other roles, we'll include them by default
				else {
					hasProducts = true;
				}
				return hasProducts
					? {
							...vendor,
							products
						}
					: null;
			})
		);

		// Filter out null entries (vendors with no products)
		const filteredVendors = vendorsWithProducts.filter((vendor) => vendor !== null);

		// Apply pagination after filtering
		const paginatedVendors = filteredVendors.slice(skip, skip + limit);

		// Get total count of vendors with products
		const totalVendors = filteredVendors.length;

		return apiResponse.successResponseWithData(res, 'Vendors fetched successfully.', {
			vendors: paginatedVendors,
			totalDoc: totalVendors
		});
	} catch (error) {
		logger.error('Error fetching nearby products:', error);
		return apiResponse.ErrorResponse(res, 'Error fetching nearby products');
	}
};
const haversineDistance = (lat1, lon1, lat2, lon2) => {
	const toRadians = (deg) => (deg * Math.PI) / 180;
	const R = 3958.8; // miles
	const dLat = toRadians(lat2 - lat1);
	const dLon = toRadians(lon2 - lon1);
	const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	return R * c;
};
export const getStoreProductsByCategory = async (req, res) => {
	try {
		const { storeId, categoryId, keyword = '', page_number = 1, page_size = 10 } = req.query;

		if (!storeId || !categoryId) {
			return apiResponse.ErrorResponse(res, 'Missing required parameters.');
		}

		const currentPage = parseInt(page_number);
		const perPage = parseInt(page_size);

		// Step 1: Get vendor's performing role
		const vendor = await UserModel.findById(storeId).lean();
		if (!vendor || !vendor.performingRole) {
			return apiResponse.ErrorResponse(res, 'Vendor has not found.');
		}

		// Step 2: Auto-detect product model
		let ProductModel;
		const role = vendor.performingRole.toLowerCase();

		switch (role) {
			case 'cannabis':
				ProductModel = CannabisProductModel;
				break;
			case 'accessories':
				ProductModel = AccessoriesProductModel;
				break;
			case 'seeds':
				ProductModel = SeedProductModel;
				break;
			default:
				return apiResponse.ErrorResponse(res, 'Invalid vendor role.');
		}

		// Step 3: Query products
		const query = {
			vendor: storeId,
			category: categoryId,
			status: 'active',
			name: { $regex: keyword, $options: 'i' }
		};

		const total = await ProductModel.countDocuments(query);
		const products = await ProductModel.find(query)
			.populate({
				path: 'category',
				match: { status: 'active' },
				select: ' _id name label status '
			})
			.populate({
				path: 'shopCategory', // Add this block
				select: 'name _id isVisibleOnCustomerBottomNavigation status label updatedAt icon' // Adjust fields as needed
			})
			.skip((currentPage - 1) * perPage)
			.limit(perPage)
			.lean();

		return apiResponse.successResponseWithData(res, 'Products get successfully.', {
			products,
			totalDoc: total
			// page_number: currentPage,
			// page_size: perPage
		});
	} catch (error) {
		logger.error('Error fetching products by store and category:', error);
		return apiResponse.ErrorResponse(res, 'Error fetching products');
	}
};
export const multipleCategoryfilterProductsforStores = async (req, res) => {
	try {
		let {
			categoryIds,
			brandName,
			minPrice,
			maxPrice,
			storeId,
			page_number = 1,
			per_page = 10,
			type,
			keyword,
			sortOrder = 'asc' // Optional: default to ascending
		} = req.query;

		minPrice = parseFloat(minPrice) || 0;
		maxPrice = parseFloat(maxPrice) || Infinity;
		page_number = parseInt(page_number);
		per_page = parseInt(per_page);

		if (typeof categoryIds === 'string') {
			categoryIds = categoryIds.split(',');
		}
		if (typeof brandName === 'string') {
			brandName = brandName.split(',');
		}

		if (!storeId) {
			return apiResponse.ErrorResponse(res, 'Store ID is required.');
		}

		let ProductModel;
		switch (type) {
			case 'cannabis':
				ProductModel = CannabisProductModel;
				break;
			case 'accessories':
				ProductModel = AccessoriesProductModel;
				break;
			case 'seeds':
				ProductModel = SeedProductModel;
				break;
			default:
				return apiResponse.ErrorResponse(res, 'Invalid vendor role.');
		}

		const skip = (page_number - 1) * per_page;

		const filterConditions = {
			'variants.price': { $gte: minPrice, $lte: maxPrice },
			'vendor': new ObjectId(storeId),
			'status': 'active'
		};

		if (Array.isArray(categoryIds) && categoryIds.length > 0) {
			filterConditions['category'] = { $in: categoryIds.map((id) => new ObjectId(id)) };
		}

		if (Array.isArray(brandName) && brandName.length > 0) {
			filterConditions['brandName'] = { $in: brandName };
		}

		if (keyword && typeof keyword === 'string' && keyword.trim() !== '') {
			filterConditions['name'] = { $regex: keyword.trim(), $options: 'i' };
		}

		// Determine sort direction
		const sortDirection = sortOrder === 'desc' ? -1 : 1;

		const aggregationPipeline = [
			{ $match: filterConditions },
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
				$lookup: {
					from: 'users',
					localField: 'vendor',
					foreignField: '_id',
					let: {
						vendor: '$vendor'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$vendor'] }] }
							}
						},
						{
							$project: {
								fullName: 1,
								businessName: 1,
								email: 1,
								performingRole: 1,
								shopSubCategory: 1
							}
						}
					],
					as: 'vendor'
				}
			},
			{ $unwind: { path: '$vendor', preserveNullAndEmptyArrays: true } },

			// 👇 Extract numeric part of brandName for natural sorting
			{
				$addFields: {
					brandNumber: {
						$convert: {
							input: {
								$ifNull: [
									{
										$arrayElemAt: [
											{
												$map: {
													input: {
														$regexFindAll: {
															input: '$brandName',
															regex: /\d+/
														}
													},
													as: 'match',
													in: '$$match.match'
												}
											},
											0
										]
									},
									'0'
								]
							},
							to: 'int',
							onError: 0,
							onNull: 0
						}
					}
				}
			},
			// 👇 Sort by extracted brandNumber
			{ $sort: { brandNumber: sortDirection } },

			{
				$facet: {
					products: [{ $skip: skip }, { $limit: per_page }],
					totalCount: [{ $count: 'count' }]
				}
			}
		];

		const result = await ProductModel.aggregate(aggregationPipeline);
		const products = result[0]?.products || [];
		const totalDocs = result[0]?.totalCount[0]?.count || 0;

		return apiResponse.successResponseWithData(res, 'Products retrieved successfully.', {
			products,
			totalDocs
		});
	} catch (err) {
		logger.error('Error filtering products:', err);
		return apiResponse.ErrorResponse(res, 'Error fetching products');
	}
};

export const searchNearbyStoreProducts = async (req, res) => {
	try {
		const { latitude, longitude, distance = 10, keyword = '', page_number = 1, page_size = 10 } = req.query;

		if (!latitude || !longitude || !distance) {
			return apiResponse.ErrorResponse(res, 'Latitude, Longitude, and Distance are required.');
		}

		const currentPage = parseInt(page_number);
		const perPage = parseInt(page_size);
		const distLimit = parseFloat(distance);

		// Step 1: Fetch vendors with valid lat/lng
		const allVendors = await UserModel.find({
			'role': { $in: ['cannabis', 'accessories', 'seeds'] },
			'businessAddress.google.latitude': { $exists: true },
			'businessAddress.google.longitude': { $exists: true }
		})
			.select('_id performingRole businessAddress.google.latitude businessAddress.google.longitude storeType')
			.lean();

		// Grouping vendor IDs
		const vendorGroups = {
			cannabis: [],
			accessories: [],
			seeds: []
		};

		for (const vendor of allVendors) {
			const role = vendor.performingRole?.toLowerCase();
			const storeType = vendor.storeType?.toLowerCase();
			const address = vendor.businessAddress?.google;
			if (!role || !address) continue;

			const vendorLat = address.latitude;
			const vendorLon = address.longitude;

			if (role === 'cannabis') {
				if (typeof vendorLat !== null && typeof vendorLon !== null) {
					const dist = haversineDistance(latitude, longitude, vendorLat, vendorLon);
					if (dist <= distLimit) {
						vendorGroups.cannabis.push(vendor._id);
					}
				}
			} else if (role === 'accessories' || role === 'seeds') {
				const withinDistance =
					typeof vendorLat !== null && typeof vendorLon !== null && haversineDistance(latitude, longitude, vendorLat, vendorLon) <= distLimit;

				if ((storeType === 'local' || storeType === 'hybrid') && withinDistance) {
					vendorGroups[role].push(vendor._id);
				}
				if (storeType === 'online' || storeType === 'hybrid') {
					vendorGroups[role].push(vendor._id);
				}
			}
		}

		const keywordRegex = { $regex: keyword, $options: 'i' };
		const queries = [];

		if (vendorGroups.cannabis.length) {
			queries.push(
				CannabisProductModel.find({
					vendor: { $in: vendorGroups.cannabis },
					name: keywordRegex,
					status: 'active'
				})
					.sort({ createdAt: -1 })
					.populate({
						path: 'vendor',
						select: 'email _id fullName performingRole businessName businessAddress storeType'
					})
					.populate({
						path: 'category',
						match: { status: 'active' },
						select: ' _id name label status '
					})
					.populate({
						path: 'shopCategory', // Add this block
						select: 'name _id isVisibleOnCustomerBottomNavigation status label updatedAt icon' // Adjust fields as needed
					})
					.lean()
			);
		}
		if (vendorGroups.accessories.length) {
			queries.push(
				AccessoriesProductModel.find({
					vendor: { $in: vendorGroups.accessories },
					name: keywordRegex,
					status: 'active'
				})
					.sort({ createdAt: -1 })
					.populate({
						path: 'vendor',
						select: 'email _id fullName performingRole businessName businessAddress storeType'
					})
					.populate({
						path: 'category',
						match: { status: 'active' },
						select: ' _id name label status '
					})
					.populate({
						path: 'shopCategory', // Add this block
						select: 'name _id isVisibleOnCustomerBottomNavigation status label updatedAt icon' // Adjust fields as needed
					})
					.lean()
			);
		}
		if (vendorGroups.seeds.length) {
			queries.push(
				SeedProductModel.find({
					vendor: { $in: vendorGroups.seeds },
					name: keywordRegex,
					status: 'active'
				})
					.sort({ createdAt: -1 })
					.populate({
						path: 'vendor',
						select: 'email _id fullName performingRole businessName businessAddress storeType'
					})
					.populate({
						path: 'category',
						match: { status: 'active' },
						select: ' _id name label status '
					})
					.populate({
						path: 'shopCategory', // Add this block
						select: 'name _id isVisibleOnCustomerBottomNavigation status label updatedAt icon' // Adjust fields as needed
					})
					.lean()
			);
		}

		const results = await Promise.all(queries);
		const allProducts = results.flat();

		// Optional: sort by vendor.businessName and product name if needed
		const total = allProducts.length;
		const paginated = allProducts.slice((currentPage - 1) * perPage, currentPage * perPage);

		return apiResponse.successResponseWithData(res, 'Products fetched successfully.', {
			products: paginated,
			totalDoc: total
		});
	} catch (error) {
		logger.error('Error in searchNearbyStoreProducts:', error);
		return apiResponse.ErrorResponse(res, 'Internal server error');
	}
};

// updated closes here
export const addProduct = async (req, res) => {
	try {
		const {
			name,
			description,
			price,
			shopCategoryLabel,
			category,
			sku,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			quantity,
			thc,
			thumbImage,
			images
		} = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ label: shopCategoryLabel });
		if (!isShopCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Shop Category!');
		}

		const isCategoryExist = await CategoryModel.findOne({ _id: category, shopCategory: isShopCategoryExist._id });
		if (!isCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Category!');
		}

		const insertVal = {
			vendorId: req.user.id,
			name,
			description,
			price,
			shopCategory: isShopCategoryExist._id,
			category: isCategoryExist._id,
			sku,
			quantity,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			thc,
			thumbImage,
			images
		};
		const product = await new ProductModel(insertVal).save();

		return apiResponse.successResponseWithData(res, 'Product Added Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateProduct = async (req, res) => {
	try {
		const { id } = req.params;
		const {
			name,
			description,
			price,
			shopCategoryLabel,
			category,
			sku,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			quantity,
			thc,
			thumbImage,
			images,
			status
		} = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ label: shopCategoryLabel });
		if (!isShopCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Shop Category!');
		}

		const isCategoryExist = await CategoryModel.findOne({ _id: category, shopCategory: isShopCategoryExist._id });
		if (!isCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Category!');
		}
		const updateVal = {
			name,
			description,
			price,
			sku,
			quantity,
			stock: quantity > 0 ? 'in_stock' : 'out_of_stock',
			thc,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			shopCategory: isShopCategoryExist._id,
			category: isCategoryExist._id,
			thumbImage,
			images,
			status
		};
		const product = await ProductModel.findOneAndUpdate(
			{ _id: id, vendorId: req?.user?.id },
			{ $set: updateVal },
			{ runValidators: true, new: true }
		);
		if (!product) {
			return apiResponse.notFoundResponse(res, 'Product is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Product Update Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const getProductsForVendors = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const products = await ProductModel.aggregate([
			{
				$lookup: {
					from: 'shopcategories',
					localField: 'id',
					foreignField: 'shopCategory',
					let: {
						shopCategoryId: '$shopCategory'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$shopCategoryId'] }] }
							}
						}
					],
					as: 'shopCategory'
				}
			},
			{ $unwind: '$shopCategory' },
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
					price: {
						$toString: '$price'
					},
					quantity: {
						$toString: '$quantity'
					},
					sale: {
						$toString: '$sale'
					},
					createdAt: {
						$dateToString: {
							date: '$createdAt',
							format: '%Y-%m-%d'
						}
					}
				}
			},
			{
				$match: {
					$or: [
						{ name: { $regex: keyword, $options: 'i' } },
						{ description: { $regex: keyword, $options: 'i' } },
						{ sku: { $regex: keyword, $options: 'i' } },
						{ price: { $regex: keyword, $options: 'i' } },
						{ quantity: { $regex: keyword, $options: 'i' } },
						{ productId: { $regex: keyword, $options: 'i' } },
						{ 'category.name': { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ sale: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } },
						{ thc: { $regex: keyword, $options: 'i' } },
						{ createdAt: { $regex: keyword, $options: 'i' } }
					],
					vendorId: new ObjectId(req.user.id)
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					product: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Products Get Successfully', {
			products: products[0]?.product,
			totalDoc: products[0]?.totalCount[0]?.count ? products[0]?.totalCount[0]?.count : 0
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
			const product = await ProductModel.findOneAndDelete({ _id: id });
			if (!product) {
				return apiResponse.notFoundResponse(res, 'Product is not found!');
			}
		} else {
			const product = await ProductModel.findOneAndDelete({ _id: id, vendorId: req?.user.id });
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

export const getProductFilterWise = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';
		const category = req?.query?.category ? req?.query?.category : '';
		const shopCategory = req?.query?.shopCategory ? req?.query?.shopCategory : '';
		const min = req?.query?.min;
		const max = req?.query?.max;
		const pickup = req?.query?.pickup;
		const quickDeliveryProduct = req?.query?.quickDeliveryProduct;
		const isMedicalOnly = req?.query?.isMedicalOnly;

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);
		const filter = { status: 'active', images: { $exists: true, $ne: [] } };
		if (shopCategory) {
			filter.shopCategory = shopCategory;
		}
		if (category) {
			filter.category = category;
		}
		if (min && max) {
			filter.price = { $gte: min, $lte: max };
		}
		if (pickup) {
			filter.isPickUpPossible = pickup;
		}
		if (quickDeliveryProduct) {
			filter.quickDeliveryProduct = quickDeliveryProduct;
		}
		if (isMedicalOnly) {
			filter.isMedicalOnly = isMedicalOnly;
		}
		// if (keyword) {
		// 	filter.$or = [
		// 		{ name: { $regex: keyword, $options: 'i' } },
		// 		{ description: { $regex: keyword, $options: 'i' } },
		// 		{ 'vendorId.businessName': { $regex: keyword, $options: 'i' } },
		// 		{ 'vendorId.description': { $regex: keyword, $options: 'i' } },
		// 		{ 'category.name': { $regex: keyword, $options: 'i' } },
		// 		{ 'shopCategory.name': { $regex: keyword, $options: 'i' } }
		// 	];
		// }
		const array = [];
		(await ProductModel.find(filter).limit(limit).skip(skip).sort({ id: -1 }).populate('vendorId', 'businessName')).map(async (item) => {
			const favorite = await SaveProductModel.countDocuments({ productId: item._id, customerId: req?.user?.id });
			// console.log('item', item);

			const obj = {
				_id: item._id,
				name: item.name,
				price: item.price,
				categoryId: item.category._id,
				shopCategoryId: item.shopCategory._id,
				categoryName: item.category.name,
				vendorId: item?.vendorId?._id,
				businessName: item?.vendorId?.businessName,
				performingRole: item?.vendorId?.performingRole,
				// businessName: businessName?.businessName,
				thc: item.thc,
				thumbImage: item.thumbImage,
				images: item.images,
				isFavorite: favorite ? true : false
			};

			return array.push(obj);
		});
		const totalDoc = await ProductModel.countDocuments(filter);
		// const products = await ProductModel.find(filter).limit(limit).skip(skip).sort({ id: -1 });
		// const totalDoc = await ProductModel.countDocuments(filter);
		return apiResponse.successResponseWithData(res, 'Products Get Successfully', {
			products: array,
			totalDoc
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getShopCategoryAndCategoryWiseProduct = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const category = req?.query?.category ? req?.query?.category : '';
		const shopCategory = req?.query?.shopCategory ? req?.query?.shopCategory : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		if (!ObjectId.isValid(category) || !ObjectId.isValid(shopCategory)) {
			return apiResponse.ErrorResponse(res, 'Invalid Category or Shop Category Id');
		}
		const product = await ProductModel.find({
			$and: [{ category: new ObjectId(category) }, { shopCategory: new ObjectId(shopCategory) }, { status: 'active' }]
		})
			.limit(limit)
			.skip(skip)
			.sort({ _id: -1 });

		// let totalDoc = await ProductModel.countDocuments({ productType });

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', { product });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

const fetchProductsForStoreWiseFilter = async (storeId, keyword, category, shopCategory, min, max, page_size, skip, brandName) => {
	const productModels = [CannabisProductModel, AccessoriesProductModel, SeedProductModel];

	const productPromises = productModels.map(async (model) => {
		try {
			// Define the base query for each model
			let query = {
				vendor: new ObjectId(storeId)
			};

			// Keyword search
			if (keyword) {
				query = {
					...query,
					'status': 'active',
					'category.status': 'active',
					'$or': [
						{ name: { $regex: keyword, $options: 'i' } },
						{ description: { $regex: keyword, $options: 'i' } },
						{ sku: { $regex: keyword, $options: 'i' } },
						{ productId: { $regex: keyword, $options: 'i' } },
						{ 'category.name': { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ sale: { $regex: keyword, $options: 'i' } },
						{ thc: { $regex: keyword, $options: 'i' } }
					]
				};
			}

			// Category and shopCategory filters
			if (category) query['category'] = category;
			if (shopCategory) query['shopCategory'] = shopCategory;

			// Brand filter
			if (brandName) query['brandName'] = brandName;

			// Price range filters
			if (min || max) {
				query['variants'] = {
					$elemMatch: {
						...(min && { price: { $gte: parseFloat(min) } }),
						...(max && { price: { $lte: parseFloat(max) } })
					}
				};
			}

			// Query the model with pagination
			const products = await model.find(query).skip(skip).limit(page_size).sort({ _id: -1 });

			// console.log(`Fetched ${products.length} products for model: ${model.modelName}`);
			return products;
		} catch (error) {
			console.error(`Error in query for model ${model.modelName}:`, error);
			return [];
		}
	});

	// Wait for all product queries to finish
	const productResults = await Promise.all(productPromises);

	// Flatten results into one array
	const allProducts = productResults.flat();

	// Calculate the total count
	const totalCount = allProducts.length;

	return { products: allProducts, totalCount };
};

export const storeWiseProductFilterWise = async (req, res) => {
	try {
		const page_size = parseInt(req.query.per_page) || 10;
		const page_number = parseInt(req.query.page_number) || 1;
		const keyword = req.query.keyword ? req.query.keyword.trim() : '';
		const storeId = req.query.storeId;
		const category = req.query.category;
		const shopCategory = req.query.shopCategory;
		const min = req.query.min;
		const max = req.query.max;
		const brandName = req.query.brandName;

		// Validate storeId
		if (!ObjectId.isValid(storeId)) {
			return apiResponse.ErrorResponse(res, 'Invalid Store Id');
		}

		const skip = (page_number - 1) * page_size;

		// Fetch products from all models with additional filters
		const { products, totalCount } = await fetchProductsForStoreWiseFilter(
			storeId,
			keyword,
			category,
			shopCategory,
			min,
			max,
			page_size,
			skip,
			brandName
		);

		// Response
		return apiResponse.successResponseWithData(res, 'Products fetched successfully', {
			products,
			totalDoc: totalCount
		});
	} catch (error) {
		console.error('Error fetching store-wise products:', error);
		return apiResponse.ErrorResponse(res, 'Internal Server Error');
	}
};

export const getShopCategoryWiseProduct = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const category = req?.query?.category ? req?.query?.category : '';
		const shopCategory = req?.query?.shopCategory ? req?.query?.shopCategory : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		if (!ObjectId.isValid(shopCategory)) {
			return apiResponse.ErrorResponse(res, 'Invalid Shop Category Id');
		}
		const product = await ProductModel.find({
			$and: [{ shopCategory: new ObjectId(shopCategory) }, { status: 'active' }]
		})
			.limit(limit)
			.skip(skip)
			.sort({ _id: -1 });

		// let totalDoc = await ProductModel.countDocuments({ productType });

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', { product });
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const allProductList = async (req, res) => {
	try {
		const page_size = req.query.per_page ? req.query.per_page : 10;
		const page_number = req.query.page_number ? req.query.page_number : 1;
		const keyword = req?.query?.keyword ? req?.query?.keyword : '';

		let skip = page_number > 1 ? page_size * (page_number - 1) : 0;
		let limit = page_number > 0 ? page_size * page_number : Number(page_size);

		const products = await ProductModel.aggregate([
			{
				$lookup: {
					from: 'users',
					localField: 'id',
					foreignField: 'vendorId',
					let: {
						vendorId: '$vendorId'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$vendorId'] }] }
							}
						},
						{
							$lookup: {
								from: 'accessoriesvendors',

								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
										}
									}
								],
								as: 'accessories'
							}
						},
						{
							$unwind: {
								path: '$accessories',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$replaceRoot: {
								// merge fields of and move them all the way up
								newRoot: { $mergeObjects: ['$$ROOT', '$accessories'] }
							}
						},
						{
							$lookup: {
								from: 'cannabisvendors',

								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
										}
									}
								],
								as: 'cannabis'
							}
						},
						{
							$unwind: {
								path: '$cannabis',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$replaceRoot: {
								// merge fields of and move them all the way up
								newRoot: { $mergeObjects: ['$$ROOT', '$cannabis'] }
							}
						},
						{
							$lookup: {
								from: 'seedvendors',

								pipeline: [
									{
										$match: {
											$expr: { $and: [{ $eq: ['$vendorId', '$$vendorId'] }] }
										}
									}
								],
								as: 'seed'
							}
						},
						{
							$unwind: {
								path: '$seed',
								preserveNullAndEmptyArrays: true
							}
						},
						{
							$replaceRoot: {
								// merge fields of and move them all the way up
								newRoot: { $mergeObjects: ['$$ROOT', '$seed'] }
							}
						},

						{
							$project: {
								verification: 0,
								password: 0,
								accessories: 0,
								cannabis: 0,
								seed: 0,
								_id: 0
							}
						}
					],
					as: 'vendorId'
				}
			},
			{ $unwind: '$vendorId' },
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
				$lookup: {
					from: 'shopcategories',
					localField: 'id',
					foreignField: 'shopCategory',
					let: {
						shopCategoryId: '$shopCategory'
					},
					pipeline: [
						{
							$match: {
								$expr: { $and: [{ $eq: ['$_id', '$$shopCategoryId'] }] }
							}
						}
					],
					as: 'shopCategory'
				}
			},
			{ $unwind: '$shopCategory' },
			{
				$addFields: {
					'vendorId._id': {
						$toObjectId: '$vendorId.vendorId'
					},
					'price': {
						$toString: '$price'
					},
					'quantity': {
						$toString: '$quantity'
					},
					'sale': {
						$toString: '$sale'
					},
					'createdAt': {
						$dateToString: {
							date: '$createdAt',
							format: '%Y-%m-%d'
						}
					}
				}
			},
			{
				$match: {
					$or: [
						{ name: { $regex: keyword, $options: 'i' } },
						{ description: { $regex: keyword, $options: 'i' } },
						{ sku: { $regex: keyword, $options: 'i' } },
						{ price: { $regex: keyword, $options: 'i' } },
						{ quantity: { $regex: keyword, $options: 'i' } },
						{ productId: { $regex: keyword, $options: 'i' } },
						{ 'category.name': { $regex: keyword, $options: 'i' } },
						{ 'shopCategory.name': { $regex: keyword, $options: 'i' } },
						{ sale: { $regex: keyword, $options: 'i' } },
						{ status: { $regex: keyword, $options: 'i' } },
						{ thc: { $regex: keyword, $options: 'i' } },
						{ createdAt: { $regex: keyword, $options: 'i' } }
					],
					status: 'active'
				}
			},
			{
				$project: {
					'vendorId.vendorId': 0
				}
			},
			{ $sort: { _id: -1 } },
			{
				$facet: {
					product: [{ $limit: limit }, { $skip: skip }],
					totalCount: [{ $count: 'count' }]
				}
			}
		]);

		return apiResponse.successResponseWithData(res, 'Product Get Successfully', {
			products: products[0]?.product,
			totalDoc: products[0]?.totalCount[0]?.count ? products[0]?.totalCount[0]?.count : 0
		});
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const addProductfromAdmin = async (req, res) => {
	try {
		const {
			name,
			description,
			price,
			shopCategory,
			category,
			sku,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			quantity,
			thc,
			vendorId,
			thumbImage,
			images
		} = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ _id: new ObjectId(shopCategory) });
		if (!isShopCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Shop Category!');
		}

		const isCategoryExist = await CategoryModel.findOne({ _id: category, shopCategory: isShopCategoryExist._id });
		if (!isCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Category!');
		}
		const isVendorExist = await UserModel.findOne({ _id: vendorId, performingRole: isShopCategoryExist.label });
		if (!isVendorExist) {
			return apiResponse.notFoundResponse(res, 'This vendor does not exist this shop category!');
		}
		const insertVal = {
			vendorId: isVendorExist._id,
			name,
			description,
			price,
			shopCategory: isShopCategoryExist._id,
			category: isCategoryExist._id,
			sku,
			quantity,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			thc,
			thumbImage,
			images
		};
		const product = await new ProductModel(insertVal).save();
		return apiResponse.successResponseWithData(res, 'Product Added Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};

export const updateProductFromAdmin = async (req, res) => {
	try {
		const { id } = req.params;
		const {
			name,
			description,
			price,
			shopCategory,
			category,
			vendorId,
			sku,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			quantity,
			thc,
			thumbImage,
			images,
			status
		} = req.body;
		const isShopCategoryExist = await ShopCategoryModel.findOne({ _id: new ObjectId(shopCategory) });
		if (!isShopCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Shop Category!');
		}

		const isCategoryExist = await CategoryModel.findOne({ _id: category, shopCategory: isShopCategoryExist._id });
		if (!isCategoryExist) {
			return apiResponse.notFoundResponse(res, 'Invalid Category!');
		}
		const isVendorExist = await UserModel.findOne({ _id: vendorId, performingRole: isShopCategoryExist.label });
		if (!isVendorExist) {
			return apiResponse.notFoundResponse(res, 'This vendor does not exist this shop category!');
		}
		const updateVal = {
			name,
			description,
			price,
			sku,
			quantity,
			stock: quantity > 0 ? 'in_stock' : 'out_of_stock',
			thc,
			isPickUpPossible,
			isMedicalOnly,
			quickDeliveryProduct,
			shopCategory: isShopCategoryExist._id,
			category: isCategoryExist._id,
			vendorId: isVendorExist._id,
			thumbImage,
			images,
			status
		};
		const product = await ProductModel.findOneAndUpdate({ _id: id }, { $set: updateVal }, { runValidators: true, new: true });
		if (!product) {
			return apiResponse.notFoundResponse(res, 'Product is not found!');
		}

		return apiResponse.successResponseWithData(res, 'Product Update Successfully', product);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const uploadDummyProducts = async (req, res) => {
	try {
		const result = await uploadFile({
			file: req.file
		});

		const data = result?.data?.map((item) => {
			item.productType = req.body.type;
			return item;
		});

		// Get database connection
		const db = mongoose.connection.db;

		// Get the collection where you want to insert data
		const collection = db.collection('dummyproducts'); // Replace 'products' with your collection name

		// Insert bulk data
		if (data && data.length > 0) {
			const insertResult = await collection.insertMany(data);

			return apiResponse.successResponseWithData(res, 'Products Uploaded Successfully', {
				success: true,
				data: insertResult,
				insertedCount: insertResult.insertedCount
			});
		} else {
			return apiResponse.ErrorResponse(res, 'No valid data to insert');
		}
	} catch (error) {
		return apiResponse.ErrorResponse(res, error);
	}
};

export const updateDummyBrands = async (req, res) => {
	try {
		const result = await uploadFile({ file: req.file });

		// Validate Excel data
		const data = result?.data?.filter((item) => item?.name && item?.Brands && item?.businessName);

		if (!data || data.length === 0) {
			return apiResponse.ErrorResponse(res, 'No valid rows with "name", "Brands", and "businessName".');
		}

		// Get DB connection
		const db = mongoose.connection.db;
		const usersCollection = db.collection('users');
		const productsCollection = db.collection('cannabisproducts');

		let updatedCount = 0;
		const failedUpdates = [];

		// Build cache to avoid repeated user lookups
		const businessIdCache = {};

		for (const item of data) {
			const name = item.name?.trim();
			const brandName = item.Brands?.trim();
			const businessName = item.businessName?.trim();

			if (!name || !brandName || !businessName) {
				failedUpdates.push({
					name,
					businessName,
					reason: 'Missing name, brandName, or businessName'
				});
				continue;
			}

			// Resolve business _id (vendorId)
			let vendorId = businessIdCache[businessName];

			if (!vendorId) {
				const user = await usersCollection.findOne({ businessName });

				if (!user) {
					failedUpdates.push({
						name,
						businessName,
						reason: 'Business not found in users collection'
					});
					continue;
				}

				vendorId = user._id;
				businessIdCache[businessName] = vendorId;
			}

			// Update the matching cannabis product
			const updateResult = await productsCollection.updateOne({ name, vendor: vendorId }, { $set: { brandName } });

			if (updateResult.modifiedCount > 0) {
				updatedCount += updateResult.modifiedCount;
			} else {
				failedUpdates.push({
					name,
					businessName,
					reason: 'No matching cannabis product found for name and vendor'
				});
			}
		}

		return apiResponse.successResponseWithData(res, 'Brand names updated with detailed results', {
			success: true,
			updatedCount,
			notUpdated: failedUpdates
		});
	} catch (error) {
		console.error('Error updating brands:', error);
		return apiResponse.ErrorResponse(res, error);
	}
};
