import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { UserModel } from '../../models/UserModel.js';
import { OrderModel } from '../../models/OrderModel.js';
import { AddressModel } from '../../models/AddressModel.js';
import { CannabisVendorModel } from '../../models/CannabisVendor.js';
import { AccessoriesProductModel } from '../../models/AccessoriesProduct.js';

export async function seedOrderPlace() {
	await mongoose.connect(process.env.MONGODB_URL);
	const customers = await UserModel.find({ role: 'customer' }).select({ password: 0, verification: 0 });
	const cannabis = await UserModel.findOne({ email: 'accessories@cannabis.com' }).select({ password: 0, verification: 0 });
	const vendor = await CannabisVendorModel.findOne({ vendorId: cannabis._id }).select({ password: 0, verification: 0 });

	const products = await AccessoriesProductModel.find({ vendor: cannabis._id });

	if (!products.length) {
		console.log('No products found for this vendor.');
		return;
	}

	for (let i = 0; i < Math.min(customers.length, 20); i++) {
		const addressData = {
			userId: customers[i]._id,
			streetNumber: 100,
			state: 'Michigan',
			description: 'Near Airport',
			apartment: '10/A',
			google: {
				latitude: 37.7749,
				longitude: -122.4194,
				latitudeDelta: 0.01,
				longitudeDelta: 0.01
			},
			name: 'My Address',
			phone: '1731581988'
		};
		const address = await new AddressModel(addressData).save();

		const orderData = {
			vendor: {
				vendorId: cannabis._id,
				businessName: cannabis.businessName
			},
			customer: {
				customerId: customers[i]._id,
				fullName: customers[i].fullName,
				email: customers[i].email,
				phone: customers[i].phone
			},
			orderType: i % 3 === 0 ? 'delivery' : 'pickup',
			address: {
				shippingAddress: address,
				isSameShippingAndBilling: i % 2 === 0
			},

			products: products.slice(0, 2).map((product) => ({
				productId: product._id,
				productType: 'accessories',
				description: product.description,
				name: product.name,
				categoryId: product.category._id,
				categoryName: product.category.name,
				quantity: 1,
				price: product.variants[0].price,
				variants: [
					{
						...product.variants[0],
						weight: `${product.variants[0].weight.value}${product.variants[0].weight.unit}`
					}
				]
			})),
			shopCategorylabel: products[0].shopCategory.label,
			payment: {
				method: 'cod',
				status: 'unpaid'
			},
			trackingLog: { status: 'order_placed' },
			taxes: 5,
			discount: 10,
			deliveryFee: i % 3 === 0 ? 10 : 0,
			serviceFee: 10,
			coupon: 'Abc100',
			tipAmount: 15,
			status: 'order_placed'
		};

		orderData.subTotal =
			orderData.deliveryFee +
			orderData.serviceFee +
			orderData.tipAmount +
			orderData.taxes +
			products[0].variants[0].price +
			products[1].variants[0].price;
		orderData.totalAmount = orderData.subTotal - orderData.discount;
		await new OrderModel(orderData).save();

		// await OrderModel.findOneAndUpdate({ 'vendor.vendorId': cannabis._id }, orderData, { upsert: true, new: true });
	}

	console.log('Order seeding completed successfully!');
}
