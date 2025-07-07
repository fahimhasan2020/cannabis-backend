import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';
import { ShopCategoryModel } from './ShopCategoryModel.js';
import { CategoryModel } from './CategoryModel.js';

const CannabisProductSchema = new Schema(
	{
		_id: {
			type: Number,
			required: [true, 'Product ID is required.'] // Custom error message
		},
		metrcId: {
			type: Number
		},
		deliveryId: {
			type: Number
		},
		temporaryTestData: {
			type: Object
		},
		packageId: {
			type: Number
		},
		name: {
			type: String,
			required: [true, 'Product name is required.']
		},
		description: {
			type: String,
			default: 'No description provided.'
		},
		shopCategory: {
			type: Schema.Types.ObjectId,
			ref: ShopCategoryModel,
			autopopulate: true,
			required: [true, 'Shop Category is required']
		},
		category: {
			type: Schema.Types.ObjectId,
			ref: CategoryModel,
			autopopulate: true,
			required: [true, 'Category is required']
		},
		metrcCategory: {
			type: String
		},
		vendor: {
			type: Schema.Types.ObjectId,
			ref: UserModel,
			autopopulate: { select: ['_id', 'email', 'fullName', 'businessName', 'performingRole'] }
		},
		status: {
			type: String,
			enum: ['active', 'inactive'],
			default: 'active'
		},
		tags: {
			type: [String],
			validate: {
				validator: (tags) => tags.length <= 10,
				message: 'You can assign up to 10 tags only.'
			}
		},
		variants: [
			{
				variantId: {
					type: Number,
					required: true
					// unique: true // Ensure the variantId is unique within the entire collection
				},
				title: {
					type: String,
					required: [true, 'Variant title is required.']
				},
				sku: {
					type: String
				},
				thc: {
					type: String,
					default: '0'
				},
				packageSize: {
					type: String
				},
				dosageAmount: {
					type: String
				},
				price: {
					type: Number,
					required: [true, 'Price is required for each variant.'],
					min: [0, 'Price must be greater than or equal to 0.']
				},
				wholesale: {
					type: Number
				},
				menuPrice: {
					type: Number
				},
				processingFee: {
					type: Number
				},
				droppzPrice: {
					type: Number
				},
				stateSalesTax: {
					type: Number
				},
				stateExciseTax: {
					type: Number
				},
				localExciseTax: {
					type: Number
				},
				totalTax: {
					type: Number
				},
				totalTax: {
					type: Number
				},
				storeProfit: {
					type: Number
				},
				profitMargin: {
					type: Number
				},
				inventory: {
					quantity: {
						type: Number,
						default: 0,
						min: [0, 'Quantity cannot be negative.']
					},
					policy: {
						type: String,
						enum: {
							values: ['continue', 'deny'],
							message: 'Inventory policy must be either "continue" or "deny".'
						},
						default: 'continue'
					},
					management: {
						type: String,
						default: 'droppz'
					}
				},
				weight: {
					value: {
						type: Number,
						default: 0,
						min: [0, 'Weight must be greater than or equal to 0.']
					},
					unit: {
						type: String,
						default: 'g'
						// enum: ['kg', 'g', 'ea', 'oz']
					}
				},
				barcode: String,
				taxCode: String
			}
		],
		images: {
			type: [String]
			// required: [true, 'THC is required']
		},
		discounts: [
			{
				code: String,
				value: {
					type: Number,
					required: [true, 'Discount value is required.'],
					min: [0, 'Discount value must be greater than or equal to 0.']
				},
				type: {
					type: String,
					enum: {
						values: ['percentage', 'fixed'],
						message: 'Discount type must be either "percentage" or "fixed".'
					}
				}
			}
		],
		totalInventoryCount: {
			type: Number,
			default: 0,
			min: [0, 'Total inventory count cannot be negative.']
		},
		brandName: {
			type: String,
			default: 'Brand 1'
		},
		createdAt: {
			type: Date,
			default: Date.now
		},
		updatedAt: {
			type: Date,
			default: Date.now
		}
	},
	{
		timestamps: true // Automatically adds createdAt and updatedAt
	}
);

// Auto-generate a 7-digit unique product ID
CannabisProductSchema.pre('validate', async function (next) {
	// Auto-generate a 7-digit unique product ID
	if (!this._id) {
		let uniqueId;
		let isUnique = false;

		while (!isUnique) {
			uniqueId = Math.floor(1000000 + Math.random() * 9000000);
			const existingProduct = await model('CannabisProduct').findOne({ _id: uniqueId });
			if (!existingProduct) isUnique = true;
		}
		this._id = uniqueId;
	}

	// Auto-generate variant IDs if not provided
	if (this.variants && Array.isArray(this.variants)) {
		this.variants.forEach((variant) => {
			if (!variant.variantId) {
				variant.variantId = Math.floor(1000000 + Math.random() * 9000000);
			}
		});
	}

	next();
});

CannabisProductSchema.plugin(mongooseAutpopulate);

const CannabisProductModel = model('CannabisProduct', CannabisProductSchema);
export { CannabisProductModel };
