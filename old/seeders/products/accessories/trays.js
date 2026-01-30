import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { ShopCategoryModel } from '../../../models/ShopCategoryModel.js';
import { CategoryModel } from '../../../models/CategoryModel.js';
import { AccessoriesProductModel } from '../../../models/AccessoriesProduct.js';
import { UserModel } from '../../../models/UserModel.js';
export async function seedTraysProduct() {
	await mongoose.connect(process.env.MONGODB_URL);
	const vendor = await UserModel.findOne({ email: 'accessories1@cannabis.com' });
	if (!vendor) {
		console.error('vendor is not found');
		process.exit(1);
	}
	const shopCategory = await ShopCategoryModel.findOne({ name: 'Accessories' }).select({ _id: 1 });
	const category = await CategoryModel.findOne({ name: 'Rolling Trays' }).select({ _id: 1 });

	const data = [
		{
			name: 'Metal Rolling Tray',
			description: 'Metal Rolling Tray is durable and easy to clean, perfect for rolling your own cigarettes or joints.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Durable Rolling Tray', 'Metal Herb Tray', 'Sleek Rolling Tray'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Shatter',
					sku: 'SHG1',
					price: 39.99,
					inventory: {
						quantity: 50,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210001',
					taxCode: 'TAX002'
				}
			],
			images: ['1740827314198-Sd0fad27c96c1456ebe329251cba41ff67.jpg_960x960q80.jpg_.webp'],
			discounts: [
				{
					code: 'BHO15',
					value: 15,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Glass Rolling Tray',
			description: 'Glass Rolling Tray features a smooth surface and stylish design, making it both functional and attractive.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Transparent Rolling Tray', 'Glass Herb Tray', 'Easy-Clean Tray'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Diamonds',
					sku: 'LRD1',
					price: 59.99,
					inventory: {
						quantity: 75,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210002',
					taxCode: 'TAX002'
				}
			],
			images: ['1740827365797-RAW-Crystal-Glass-Rolling-Tray.png'],
			discounts: [
				{
					code: 'DIAMOND20',
					value: 20,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Wooden Rolling Tray',
			description: 'Wooden Rolling Tray offers a classic look and feel, with plenty of space for all your rolling needs.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Natural Rolling Tray', 'Wood Herb Tray', 'Eco-Friendly Tray'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Crumble',
					sku: 'CRW1',
					price: 34.99,
					inventory: {
						quantity: 60,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210003',
					taxCode: 'TAX002'
				}
			],
			images: ['1740827419596-il_794xN.4419151747_k5m7.webp'],
			discounts: [
				{
					code: 'WAX10',
					value: 10,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Silicone Rolling Tray',
			description: 'Silicone Rolling Tray is flexible and easy to clean, making it perfect for travel and everyday use.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Flexible Rolling Tray', 'Silicone Herb Tray', 'Non-Slip Tray'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Terp Sauce',
					sku: 'TSA1',
					price: 54.99,
					inventory: {
						quantity: 40,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210004',
					taxCode: 'TAX002'
				}
			],
			images: ['1740827466554-61xaswwapQL._AC_SL1500_.jpg'],
			discounts: [
				{
					code: 'SAUCE5',
					value: 5,
					type: 'percentage'
				}
			]
		},
		{
			name: 'Custom Rolling Tray',
			description: 'Custom Rolling Tray can be personalized with your own design or logo, making it a unique and functional accessory.',
			category: category._id,
			shopCategory: shopCategory._id,
			tags: ['Personalized Rolling Tray', 'Custom Herb Tray', 'Unique Design Tray'],
			vendor: vendor._id,
			variants: [
				{
					title: '1g Budder',
					sku: 'BDR1',
					price: 44.99,
					inventory: {
						quantity: 70,
						policy: 'continue',
						management: 'droppz'
					},
					weight: {
						value: 1,
						unit: 'g'
					},
					barcode: '9876543210005',
					taxCode: 'TAX002'
				}
			],
			images: ['1740827524918-TinTrayClients.webp'],
			discounts: [
				{
					code: 'BUDDER10',
					value: 10,
					type: 'percentage'
				}
			]
		}
	];
	await Promise.all(
		data.map(async (item) => {
			await AccessoriesProductModel(item).save();
		})
	);
	console.log('Trays Product created successfully');

	// Close the database connection
	await mongoose.disconnect();
}
