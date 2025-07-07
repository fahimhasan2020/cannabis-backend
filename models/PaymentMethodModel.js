import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';

import mongooseAutpopulate from 'mongoose-autopopulate';

const paymentMethodSchema = new Schema({
	name: {
		type: String,
		required: [true, 'Bank Name is required']
	},
	userId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	accountNumber: {
		type: String,
		required: [true, 'Account Number is required']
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

paymentMethodSchema.plugin(mongooseAutpopulate);
const PaymentMethodModel = model('PaymentMethod', paymentMethodSchema);
export { PaymentMethodModel };
