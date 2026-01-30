import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { ShopCategoryModel } from './ShopCategoryModel.js';
import { ProductModel } from './ProductModel.js';
import { UserModel } from './UserModel.js';
import { customAlphabet } from 'nanoid';
import { CategoryModel } from './CategoryModel.js';
import { PaymentProcessingModel } from './PaymentProcessingModel.js';
import { CannabisProductModel } from './CannabisProduct.js';
import { AccessoriesProductModel } from './AccessoriesProduct.js';
import { SeedProductModel } from './SeedProduct.js';

const nanoid = customAlphabet('1234567890', 7);
const OrderSchema = new Schema({
	_id: { type: String, required: true },
	customer: {
		customerId: { type: Schema.Types.ObjectId, ref: UserModel },
		fullName: {
			type: String,
			required: [true, 'Full name is required']
		},
		email: {
			type: String,
			required: [true, 'Email is required']
		},
		phone: {
			type: String,
			required: [true, 'Phone is required']
		},
		verifiedDocumentNumber: {
			type: String
		},
		documentType: {
			type: String
		},
		shippingAddress: {
			type: Object
		}
	},
	vendor: {
		vendorId: { type: Schema.Types.ObjectId, ref: UserModel },
		businessName: {
			type: String,
			required: [true, 'Business name is required']
		},
		fullName: {
			type: String
		},
		businessAddress: {
			type: Object
		},
		phone: {
			type: String
		},
		metrcLicenseNumber: {
			type: String
		},
		email: {
			type: String
		}
	},
	driver: {
		driverId: { type: Schema.Types.ObjectId, ref: UserModel },
		assignDriverId: { type: Schema.Types.ObjectId },
		fullName: {
			type: String
		},
		email: {
			type: String
		},
		drivingLicenseNumber: {
			type: String
		},
		licensePlateNumber: {
			type: String
		}
	},
	delivery: {
		startTime: {
			type: String
		},
		endTime: {
			type: String
		},
		deliveryDate: {
			type: Date
		}
	},
	vehicle: {
		vehicleModel: {
			type: String
		},
		vehicleColor: {
			type: String
		},
		vin: {
			type: String
		},
		vehicleRegistration: {
			type: String
		},
		licensePlateNumber: {
			type: String
		}
	},
	products: [
		{
			productId: {
				type: String,
				required: [true, 'Product Id is required']
			},
			// productType: {
			// 	type: String,
			// 	enum: ['cannabis', 'accessories', 'seeds'],
			// 	required: [true, 'Product Type is required']
			// },
			name: {
				type: String,
				required: [true, 'Product Name is required']
			},
			description: {
				type: String,
				required: [true, 'Description Name is required']
			},
			categoryId: {
				type: Schema.Types.ObjectId,
				ref: CategoryModel,
				autopopulate: true,
				required: [true, 'Category Id is required']
			},
			categoryName: { type: String, required: [true, 'Category Name is required'] },
			price: {
				type: Number,
				cast: '{VALUE} is not a number',
				required: [true, 'Price is required']
			},
			quantity: {
				type: Number,
				cast: '{VALUE} is not a number',
				required: [true, 'Quantity is required']
			},
			variants: {
				variantId: {
					type: String,
					required: [true, 'Variants id is required']
				},
				title: {
					type: String,
					required: [true, 'Variants title is required']
				},
				sku: {
					type: String,
					required: [true, 'Variants sku is required']
				},
				price: {
					type: String,
					required: [true, 'Price is required']
				},
				weight: {
					value: {
						type: Number
					},
					unit: {
						type: String
					}
				},
				barcode: {
					type: String
				},
				taxCode: {
					type: String
				}
			}
		}
	],
	shopCategorylabel: {
		type: String,
		required: [true, 'Shop Category is required']
	},
	totalAmount: {
		type: Number,
		cast: '{VALUE} is not a number',
		required: [true, 'Total amount is required']
	},
	discount: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	taxes: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	subTotal: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	deliveryFee: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	serviceFee: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	tipAmount: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	coupon: {
		type: String
	},
	payment: {
		method: {
			type: String,
			enum: {
				values: ['cod', 'aeropay', 'debit_card', 'dutchie_pay'],
				message: '{VALUE} is not supported'
			},
			required: [true, 'Payment Method is required']
		},
		transaction: {
			type: Schema.Types.ObjectId,
			ref: PaymentProcessingModel,
			autopopulate: true
		}
	},
	orderType: {
		type: String,
		enum: ['delivery', 'pickup'],
		required: [true, 'Order Type is required'],
		index: true
	},
	address: {
		isSameShippingAndBilling: {
			type: Boolean,
			default: false
		},
		shippingAddress: {
			type: Object,
			required: [
				function () {
					return this.orderType === 'delivery';
				},
				'Shipping Address is required'
			]
		},
		billingAddress: {
			type: Object
		}
	},
	trackingLog: [
		{
			status: {
				type: String,
				enum: ['order_placed', 'confirmed', 'processing', 'cancelled', 'assign_driver', 'ready_for_pickup', 'enroute', 'completed', 'delivered'],
				default: 'order_placed',
				required: [true, 'Log Status is required'],
				index: true
			},
			dateAndTime: {
				type: Date,
				default: Date.now
			}
		}
	],
	status: {
		type: String,
		enum: ['order_placed', 'confirmed', 'processing', 'cancelled', , 'assign_driver', 'enroute', 'ready_for_pickup', 'completed', 'delivered'],
		required: [true, 'Status is required'],
		index: true
	},
	scanedIdCard: {
		type: String,
		required: false
	},
	signature: {
		type: String,
		required: false
	},
	isIDVerified: {
		type: Boolean,
		default: false,
		required: false
	},
	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});
OrderSchema.pre('validate', async function (next) {
	if (!this._id) {
		let uniqueId;
		let isUnique = false;

		while (!isUnique) {
			uniqueId = `${Math.floor(1000000 + Math.random() * 9000000)}`;
			const existingOrder = await model('Order').findOne({ _id: uniqueId });
			if (!existingOrder) isUnique = true;
		}
		this._id = uniqueId;
	}
	next();
});
OrderSchema.pre('save', async function (next) {
	const order = this;

	// Function to determine the correct model
	const getProductModel = async (productId) => {
		let product = await CannabisProductModel.findOne({ _id: productId });
		if (product) return CannabisProductModel;

		product = await AccessoriesProductModel.findOne({ _id: productId });
		if (product) return AccessoriesProductModel;

		product = await SeedProductModel.findOne({ _id: productId });
		if (product) return SeedProductModel;

		return null;
	};

	// Loop through products and update stock
	await Promise.all(
		order.products.map(async (item) => {
			const ProductModel = await getProductModel(item.productId);

			if (ProductModel) {
				const updatedProduct = await ProductModel.findOneAndUpdate(
					{ _id: item.productId },
					{ $inc: { 'variants.$[elem].inventory.quantity': -item.quantity } },
					{ arrayFilters: [{ 'elem.variantId': item.variantId }], new: true, runValidators: true }
				);

				// Check if all variants are out of stock, mark the product as 'out_of_stock'
				if (updatedProduct && updatedProduct.variants.every((v) => v.inventory.quantity <= 0)) {
					await ProductModel.findOneAndUpdate(
						{ _id: item.productId },
						{ totalInventoryCount: 0 }, // You can also update a custom stock status field
						{ new: true, runValidators: true }
					);
				}
			}
		})
	);

	next();
});
OrderSchema.plugin(mongooseAutpopulate);

const OrderModel = model('Order', OrderSchema);
export { OrderModel };
