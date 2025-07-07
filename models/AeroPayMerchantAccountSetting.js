import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
import { UserModel } from './UserModel.js';
const ObjectId = Obj.Types.ObjectId;

const aeropayMerchantAccountSetting = new Schema({
	apiKey: {
		type: String,
		required: [true, 'API key is required']
	},
	apiSecret: {
		type: String,
		required: [true, 'API Secret is required']
	},
	user: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	scope: {
		type: String,
		enum: ['merchant', 'user', 'userForMerchant'],
		default: 'merchant',
		required: [true, 'scope is required'],
		index: true
	},
	type: {
		type: String,
		enum: ['vendor', 'admin'],
		default: 'vendor',
	},
	merchantId: {
		type: String,
		required: [true, 'Merchant Id is required']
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

aeropayMerchantAccountSetting.plugin(mongooseAutpopulate);

const AeroPayMerchantAccountSettingModel = model('aeropaymerchantaccountsetting', aeropayMerchantAccountSetting);
export { AeroPayMerchantAccountSettingModel };
