import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import Obj from 'mongoose';
import { UserModel } from './UserModel.js';

const aeropayUserAccount = new Schema({
	userId: {
		type: String,
		required: [true, 'User Id is required']
	},
	firstName: {
		type: String
	},
	lastName: {
		type: String
	},
	email: {
		type: String
	},
	phone: {
		type: String
	},
	bankAccounts: {
		type: [Object]
	},
	user: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	associatedMerchant: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	type: {
		type: String,
		enum: ['consumer', 'business'],
		default: 'consumer'
	},
	aeropassUUID: {
		type: String
	},
	status: {
		type: String,
		enum: ['active', 'inactive'],
		default: 'active'
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

aeropayUserAccount.plugin(mongooseAutpopulate);

const AeropayUserAccount = model('aeropayuseraccount', aeropayUserAccount);
export { AeropayUserAccount };
