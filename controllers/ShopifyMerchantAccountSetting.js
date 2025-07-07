import * as apiResponse from '../helpers/apiResponse.js';
import { logger } from '../helpers/logger.js';
import Obj from 'mongoose';
import axios from 'axios';
import { shopifyMerchantAccountSettingModel } from '../models/ShopifyMerchantAccount.js';
import { AccessoriesProductModel } from '../models/AccessoriesProduct.js';
import { importImageToS3 } from '../helpers/upload.js';
const ObjectId = Obj.Types.ObjectId;
//new API
export const setupAccount = async (req, res) => {
	try {
		const { apiKey, baseUrl } = req.body;
		const insertVal = {
			apiKey,
			baseUrl,
			user: req?.user?.id
		};
		const setup = await shopifyMerchantAccountSettingModel
			.findOneAndUpdate({ user: req?.user?.id }, insertVal, { upsert: true, new: true })
			.select({ apiKey: 0 });
		// const shopifyUrl = `${baseUrl}/admin/api/2023-10/products.json`;
		// let config = {
		// 	method: 'get',
		// 	maxBodyLength: Infinity,
		// 	url: shopifyUrl,
		// 	headers: {
		// 		'X-Shopify-Access-Token': apiKey
		// 	}
		// };

		// await axios
		// 	.request(config)
		// 	.then(async (response) => {
		// 		const data = response?.data;
		// 		if (!data?.products || data.products.length === 0) {
		// 			return apiResponse.successResponseWithData(res, 'Merchant Account Setup Successfully. No products found in Shopify.', setup);
		// 		}

		// 		// Map Shopify products to Accessories schema and insert into database
		// 		const products = await Promise.all(
		// 			data.products.map(async (product) => {
		// 				const images = await Promise.all(
		// 					product.images.map(async (image, index) => {
		// 						const key = `shopify-images/${req?.user?.id}/${product.id}/image-${index + 1}.jpg`;
		// 						const s3ImageUrl = await importImageToS3(image.src, key);
		// 						return {
		// 							src: s3ImageUrl,
		// 							position: index + 1
		// 						};
		// 					})
		// 				);

		// 				return {
		// 					id: product.id,
		// 					title: product.title,
		// 					description: product.body_html,
		// 					productType: product.product_type,
		// 					vendor: req?.user?.id,
		// 					tags: product.tags ? product.tags.split(',').map((tag) => tag.trim()) : [],
		// 					variants: product.variants.map((variant) => ({
		// 						variantId: variant.id,
		// 						title: variant.title,
		// 						sku: variant.sku,
		// 						price: parseFloat(variant.price),
		// 						inventory: {
		// 							quantity: variant.inventory_quantity || 0,
		// 							policy: variant.inventory_policy || 'deny',
		// 							management: variant.inventory_management || 'shopify'
		// 						},
		// 						weight: {
		// 							value: variant.weight || 0,
		// 							unit: variant.weight_unit || 'kg'
		// 						},
		// 						barcode: variant.barcode,
		// 						taxCode: variant.tax_code || null
		// 					})),
		// 					images: images,
		// 					totalInventoryCount: product.variants.reduce((total, variant) => total + (variant.inventory_quantity || 0), 0)
		// 				};
		// 			})
		// 		);

		// 		// Bulk insert into Accessories table
		// 		await AccessoriesProductModel.insertMany(products);
		// 		return apiResponse.successResponseWithData(res, 'Merchant Account Setup Successfully', setup);
		// 	})
		// 	.catch((error) => {
		// 		console.log(error);
		// 		logger.error(error);
		// 		return apiResponse.ErrorResponse(res, error);
		// 	});
		// const { data } = await axios.get(shopifyUrl, { headers });

		return apiResponse.successResponseWithData(res, 'Merchant Account Setup Successfully', setup);
		// Check if data exists
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
export const getMerchant = async (req, res) => {
	try {
		const account = await shopifyMerchantAccountSettingModel.findOne({ user: req?.user?.id }).select({ apiKey: 0 });

		return apiResponse.successResponseWithData(res, 'Merchant account get successfully', account);
	} catch (err) {
		logger.error(err);
		return apiResponse.ErrorResponse(res, err);
	}
};
