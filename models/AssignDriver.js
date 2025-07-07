import { Schema, model } from 'mongoose';
import { OrderModel } from './OrderModel.js';

import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';

const AssignDriverSchema = new Schema({
	vendor: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'phone', 'address', 'fullName'] }
	},
	order: {
		type: Number
	},
	driver: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: true
	},
	status: {
		type: String,
		enum: ['pending', 'accept', 'delivered', 'completed', 'ready_for_pickup', 'cancelled', 'hold', 'pickup'],
		required: [true, 'Status is required'],
		index: true
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

AssignDriverSchema.plugin(mongooseAutpopulate);
const AssignDriverModel = model('AssignDriver', AssignDriverSchema);
export { AssignDriverModel };
