import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { ShopCategoryModel } from './ShopCategoryModel.js';
import { UserModel } from './UserModel.js';
import { customAlphabet } from 'nanoid';
import { CategoryModel } from './CategoryModel.js';
const nanoid = customAlphabet('1234567890', 7);

const ProductSchema = new Schema({
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'performingRole', 'businessName'] }
	},
	name: {
		type: String,
		required: [true, 'Product Name is required']
	},
	description: {
		type: String,
		required: [true, 'Description is required']
	},
	price: {
		type: Number,
		cast: '{VALUE} is not a number',
		required: [true, 'Price is required']
	},
	isPickUpPossible: {
		type: Boolean, // added for customer figma app filtering
		default: true,
		required: [true, 'Pick up possibility is required']
	},
	isMedicalOnly: {
		type: Boolean, // added for customer figma app filtering
		default: false,
		required: [true, 'Product Availability is required']
	},
	quickDeliveryProduct: {
		type: Boolean, // added for customer figma app filtering
		default: true,
		required: [true, 'Delivery within 30 minutes is required']
	},
	productId: {
		type: String,
		required: [true, 'Product Id is required'],
		default: () => nanoid(7),
		index: { unique: true }
	},
	shopCategory: {
		type: Schema.Types.ObjectId,
		ref: ShopCategoryModel,
		autopopulate: true,
		required: [true, 'Category is required']
	},
	category: {
		type: Schema.Types.ObjectId,
		ref: CategoryModel,
		autopopulate: true,
		required: [true, 'Sub Category is required']
	},
	sku: {
		type: String,
		required: [true, 'SKU is required']
	},
	quantity: {
		type: Number,
		cast: '{VALUE} is not a number',
		min: [0, 'Invalid quantity'],
		required: [true, 'Quantity is required']
	},
	sale: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	stock: {
		type: String,
		enum: ['in_stock', 'out_of_stock'],
		default: 'in_stock',
		required: [true, 'Stock is required'],
		index: true
	},
	thc: {
		type: String
	},
	thumbImage: {
		type: String
		// required: [true, 'THC is required']
	},
	images: {
		type: [String]
		// required: [true, 'THC is required']
	},
	status: {
		type: String,
		enum: ['active', 'inactive'],
		default: 'active',
		required: [true, 'Status is required'],
		index: true
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

ProductSchema.pre('save', async function (next) {
	const product = this;
	if (product.quantity < 1) {
		product.stock = 'out_of_stock';
	} else {
		product.stock = 'in_stock';
	}
	next();
});
ProductSchema.plugin(mongooseAutpopulate);

const ProductModel = model('Product', ProductSchema);
export { ProductModel };
