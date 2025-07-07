import { Schema, model } from 'mongoose';

const shopCategorySchema = new Schema({
	name: {
		type: String,
		unique: true,
		required: [true, 'Category Name is required']
	},
	label: {
		type: String,
		unique: true,
		required: [true, 'Category Label is required']
	},
	icon: {
		type: String
	},
	isVisibleOnCustomerBottomNavigation: {
		type: Boolean,
		default: false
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

const ShopCategoryModel = model('shopCategory', shopCategorySchema);
export { ShopCategoryModel };
