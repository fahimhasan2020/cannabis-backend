import { Schema, model } from 'mongoose';
import mongooseAutopopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';

const TaxAndFeesSchema = new Schema(
	{
		vendor: {
			type: Schema.Types.ObjectId,
			ref: UserModel,
			autopopulate: { select: ['_id', 'email', 'fullName', 'businessName'] }
		},
		processingFee: {
			type: Number,
			default: 0,
			min: [0, 'Processing fee must be greater than or equal to 0.']
		},
		multiplier: {
			type: Number,
			default: 2.6,
			min: [0, 'Delivery fee must be greater than or equal to 0.']
		},
		// stateSaleTax: {
		// 	type: Number,
		// 	default: 10,
		// 	min: [0, 'Delivery fee must be greater than or equal to 0.']
		// },
		stateExciseTax: {
			type: Number,
			default: 15,
			min: [0, 'Delivery fee must be greater than or equal to 0.']
		},
		stateTax: {
			type: Number,
			default: 15,
			min: [0, 'Delivery fee must be greater than or equal to 0.']
		},
		localExciseTex: {
			type: Number,
			default: 0,
			min: [0, 'Delivery fee must be greater than or equal to 0.']
		},
		createdAt: {
			type: Date,
			default: Date.now
		},
		state: {
			type: String
		},
		createdBy: {
			type: String
		},
		updatedAt: {
			type: Date,
			default: Date.now
		}
	},
	{
		timestamps: true // Automatically adds createdAt and updatedAt
	}
);

TaxAndFeesSchema.plugin(mongooseAutopopulate);

const TaxAndFeesModel = model('TaxAndFees', TaxAndFeesSchema);
export { TaxAndFeesModel };
