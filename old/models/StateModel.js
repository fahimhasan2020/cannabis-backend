import mongoose from 'mongoose';

const stateSchema = new mongoose.Schema(
	{
		stateCode: {
			type: String,
			required: true,
			uppercase: true,
			trim: true
		},
		stateName: {
			type: String,
			required: true,
			trim: true
		}
	},
	{
		timestamps: true
	}
);

export default mongoose.model('State', stateSchema);
