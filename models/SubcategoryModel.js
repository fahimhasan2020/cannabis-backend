import { Schema, model } from 'mongoose';
import { CategoryModel } from './CategoryModel.js';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;

const SubCategorySchema = new Schema({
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
	category: { type: Schema.Types.ObjectId, ref: CategoryModel, autopopulate: true },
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
SubCategorySchema.pre('save', async function (next) {
	try {
		const check = await SubCategoryModel.findOne({ category: new ObjectId(this.category), orderNumber: this.orderNumber });

		if (check && this?._id?.toString() !== check?._id?.toString()) {
			return next(`${check.name}, already has this order number`);
		}
	} catch (error) {
		return next(error);
	}

	next();
});
SubCategorySchema.plugin(mongooseAutpopulate);

const SubCategoryModel = model('Subcategory', SubCategorySchema);
export { SubCategoryModel };
