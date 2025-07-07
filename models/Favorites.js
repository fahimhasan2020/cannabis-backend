import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';
import { ProductModel } from './ProductModel.js';
import mongooseAutoPopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
const FavoritesSchema = new Schema({
	customerId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email'] }
	},
	productId: { type: Number, autopopulate: true },
	vendorId: { type: Schema.Types.ObjectId, ref: UserModel, autopopulate: { select: ['_id', 'email', 'dispensaryName'] } },
	type: {
		type: String,
		enum: ['product', 'store'],
		required: [true, 'Type is required'],
		index: true
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});
// FavoritesSchema.index([{ customerId: 1, productId: 1 }], { unique: true });
// FavoritesSchema.index({ customerId: 1, vendorId: 1 }, { unique: true });
FavoritesSchema.pre('save', async function (next) {
	try {
		if (this.productId) {
			const check = await FavoriteModel.findOne({ customerId: new ObjectId(this.customerId), productId: this.productId });

			if (check && this?._id?.toString() !== check?._id?.toString()) {
				return next(`Product already exist in favorite`);
			}
		}
		if (this.vendorId) {
			const check = await FavoriteModel.findOne({ customerId: new ObjectId(this.customerId), vendorId: new ObjectId(this.vendorId) });

			if (check && this?._id?.toString() !== check?._id?.toString()) {
				return next(`Store already exist in favorite`);
			}
		}
	} catch (error) {
		return next(error);
	}

	next();
});
FavoritesSchema.plugin(mongooseAutoPopulate);
const FavoriteModel = model('Favorites', FavoritesSchema);
export { FavoriteModel };
