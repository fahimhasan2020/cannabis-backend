import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';

const BrandsVendorSchema = new Schema({
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'fullName', 'phone', 'address', 'status', 'dob'] }
	},
	websiteUrl: {
		type: String
	},
	storeProfileLogo: {
		type: String
	},
	storeBanner: {
		type: String
	},
	instaGramProfile: {
		type: String
	},
	facebookProfile: {
		type: String
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

BrandsVendorSchema.plugin(mongooseAutpopulate);

const BrandsVendorModel = model('BrandsVendor', BrandsVendorSchema);
export { BrandsVendorModel };
