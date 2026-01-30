import { Schema, model } from 'mongoose';

const AdvertisingPackageSchema = new Schema({
	name: {
		type: String,
		unique: true,
		required: [true, 'Package Name is required']
	},
	price: {
		type: Number,
		cast: '{VALUE} is not a number',
		required: [true, 'Price is required']
	},
	descriptions: {
		type: [String],
		required: [true, 'Description is required']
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

const AdvertisingPackageModel = model('AdvertisingPackage', AdvertisingPackageSchema);
export { AdvertisingPackageModel };
