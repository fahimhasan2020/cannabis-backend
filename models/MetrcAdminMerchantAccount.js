import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';

const metrcAdminMerchantAccountSetting = new Schema({
	metrcVendorApiKey: {
		type: String,
		unique: true,
		required: [true, 'API key is required']
	},
	state: {
		type: String,
		unique: true,
		required: [true, 'State is required']
	},
	sandboxUrl: {
		type: String,
		unique: true,
		required: [true, 'Sandbox URL is required']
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

metrcAdminMerchantAccountSetting.plugin(mongooseAutpopulate);

const metrcAdminMerchantAccountSettingModel = model('metrcAdminMerchantAccountSetting', metrcAdminMerchantAccountSetting);
export { metrcAdminMerchantAccountSettingModel };
