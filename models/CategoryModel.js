import { Schema, model } from 'mongoose';
import { ShopCategoryModel } from './ShopCategoryModel.js';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;

const categorySchema = new Schema({
	name: {
		type: String,
		unique: true,
		required: [true, 'Sub Category name is required']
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
categorySchema.pre('save', async function (next) {
	try {
		const check = await CategoryModel.findOne({ shopCategory: new ObjectId(this.shopCategory), orderNumber: this.orderNumber });

		if (check && this?._id?.toString() !== check?._id?.toString()) {
			return next(`${check.name}, already has this order number`);
		}
	} catch (error) {
		return next(error);
	}

	next();
});
categorySchema.plugin(mongooseAutpopulate);

const CategoryModel = model('category', categorySchema);
export { CategoryModel };
