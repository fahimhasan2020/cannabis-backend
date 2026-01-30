import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';

import mongooseAutpopulate from 'mongoose-autopopulate';

const WithdrawSchema = new Schema({
	userId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'role', 'fullName', 'phone'] }
	},
	paymentMethod: {
		type: Object
	},
	withdrawAmount: {
		type: Number,
		cast: '{VALUE} is not a number',
		required: [true, 'Price is required']
	},
	status: {
		type: String,
		enum: ['processing', 'cancelled', 'completed'],
		default: 'processing',
		required: [true, 'Status is required'],
		index: true
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

WithdrawSchema.plugin(mongooseAutpopulate);
const WithdrawModel = model('Withdraw', WithdrawSchema);
export { WithdrawModel };
