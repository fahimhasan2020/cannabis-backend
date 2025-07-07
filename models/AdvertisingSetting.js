import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
const AdvertiseSettingSchema = new Schema({
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: true
	},
	notificationImage: {
		type: String,
		required: [true, 'Notification image is required']
	},
	manageNotification: {
		type: [Object]
	},
	status: {
		type: String,
		enum: ['active', 'inactive'],
		default: 'active',
		required: [true, 'Status is required'],
		index: true
	},
	shopCategoryLabel: {
		type: String,
		enum: ['cannabis', 'accessories', 'seeds'],
		required: [true, 'ShopCategory Label is required'],
		index: true
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});
AdvertiseSettingSchema.pre('save', async function (next) {
	try {
		if (this.vendorId) {
			const check = await AdvertiseSettingModel.findOne({
				shopCategoryLabel: this.shopCategoryLabel,
				vendorId: new ObjectId(this.vendorId)
			});

			if (check && this?._id?.toString() !== check?._id?.toString()) {
				return next(`Advertise Setting already exist`);
			}
		}
	} catch (error) {
		return next(error);
	}

	next();
});
AdvertiseSettingSchema.plugin(mongooseAutpopulate);

const AdvertiseSettingModel = model('AdvertiseSetting', AdvertiseSettingSchema);
export { AdvertiseSettingModel };
