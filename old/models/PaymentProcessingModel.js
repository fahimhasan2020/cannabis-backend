import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';

import { UserModel } from './UserModel.js';

const paymentProcessing = new Schema({
	customer: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	vendor: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	transactionData: {
		type: Object
	},
	amount: {
		type: String
	},
	status: {
		type: String,
		enum: ['processing', 'accept'],
		default: 'processing'
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

paymentProcessing.plugin(mongooseAutpopulate);

const PaymentProcessingModel = model('paymentprocessing', paymentProcessing);
export { PaymentProcessingModel };
