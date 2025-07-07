import { Schema, model } from 'mongoose';
import { ShopCategoryModel } from './ShopCategoryModel.js';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;

const shopSubCategorySchema = new Schema({
	name: {
		type: String,
		unique: true,
		required: [true, 'Sub Category name is required']
	},
	label: {
		type: String,
		unique: true,
		required: [true, 'Sub Category label is required']
	},
	icon: {
		type: String,
		required: [true, 'Icon is required']
	},
	orderNumber: {
		type: Number,
		type: Number,
		cast: '{VALUE} is not a number',
		required: [true, 'Order number is required']
	},
	shopCategory: { type: Schema.Types.ObjectId, ref: ShopCategoryModel, autopopulate: true },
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
shopSubCategorySchema.pre('save', async function (next) {
	try {
		const check = await ShopSubCategoryModel.findOne({ shopCategory: new ObjectId(this.shopCategory), orderNumber: this.orderNumber });

		if (check && this?._id?.toString() !== check?._id?.toString()) {
			return next(`${check.name}, already has this order number`);
		}
	} catch (error) {
		return next(error);
	}

	next();
});
shopSubCategorySchema.plugin(mongooseAutpopulate);

const ShopSubCategoryModel = model('shopsubcategory', shopSubCategorySchema);
export { ShopSubCategoryModel };
