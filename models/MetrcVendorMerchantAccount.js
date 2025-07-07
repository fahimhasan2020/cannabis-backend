import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
import { metrcAdminMerchantAccountSettingModel } from './MetrcAdminMerchantAccount.js';
import { UserModel } from './UserModel.js';

const metrcVendorMerchantAccountSetting = new Schema({
	metrcUserApiKey: {
		type: String,
		required: [true, 'Metrc User API key is required']
	},
	licenseNumber: {
		type: String,
		required: [true, 'Metrc License Number is required']
	},
	metrcVendor: {
		type: Schema.Types.ObjectId,
		ref: metrcAdminMerchantAccountSettingModel,
		autopopulate: { select: ['_id', 'state'] }
	},
	user: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'role', 'businessAddress'] }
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

metrcVendorMerchantAccountSetting.plugin(mongooseAutpopulate);

const metrcVendorMerchantAccountSettingModel = model('metrcVendorMerchantAccountSetting', metrcVendorMerchantAccountSetting);
export { metrcVendorMerchantAccountSettingModel };
