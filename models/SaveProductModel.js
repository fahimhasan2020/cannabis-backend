import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';
import mongooseAutoPopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
const SaveProductSchema = new Schema({
	customerId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email'] }
	},
	productId: { type: Number, autopopulate: true },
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
SaveProductSchema.pre('save', async function (next) {
	try {
		if (this.productId) {
			const check = await SaveProductModel.findOne({ customerId: new ObjectId(this.customerId), productId: this.productId });

			if (check && this?._id?.toString() !== check?._id?.toString()) {
				return next(`Product has already saved.`);
			}
		}
	} catch (error) {
		return next(error);
	}

	next();
});
SaveProductSchema.plugin(mongooseAutoPopulate);
const SaveProductModel = model('SaveProduct', SaveProductSchema);
export { SaveProductModel };
