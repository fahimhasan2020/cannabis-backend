import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
import { UserModel } from './UserModel.js';

const shopifyMerchantAccountSetting = new Schema({
	apiKey: {
		type: String,
		required: [true, 'API key is required']
	},
	baseUrl: {
		type: String,
		required: [true, 'API Secret is required']
	},
	user: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'role'] }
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

shopifyMerchantAccountSetting.plugin(mongooseAutpopulate);

const shopifyMerchantAccountSettingModel = model('shopifyMerchantAccountSetting', shopifyMerchantAccountSetting);
export { shopifyMerchantAccountSettingModel };
