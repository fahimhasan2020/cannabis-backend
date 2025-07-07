import { Schema, model } from 'mongoose';
import mongooseAutopopulate from 'mongoose-autopopulate';

const feeTierSchema = new Schema({
	minSubtotal: {
		type: Number,
		required: true
	},
	maxSubtotal: {
		type: Number,
		required: true
	},
	pickupFeeDroppz: {
		type: Number,
		required: true
	},
	selfDeliveryFeeDroppz: {
		type: Number,
		required: true
	},
	vendorDeliveryFee: {
		type: Number,
		required: true
	}
});
feeTierSchema.plugin(mongooseAutopopulate);

const FeesModel = model('Fees', feeTierSchema);
export { FeesModel };
