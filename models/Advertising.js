import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { customAlphabet } from 'nanoid';
const nanoid = customAlphabet('1234567890', 7);
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
const AdvertiseSchema = new Schema({
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: true
	},
	shopCategoryLabel: {
		type: String,
		enum: ['cannabis', 'accessories', 'seeds'],
		required: [true, 'ShopCategory Label is required'],
		index: true
	},
	clicks: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	impressions: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	engagements: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	engagementRate: {
		type: Number,
		cast: '{VALUE} is not a number',
		default: 0
	},
	adId: {
		type: String,
		default: () => nanoid(7),
		index: { unique: true }
	},
	adTitle: {
		type: String,
		required: [true, 'Ad title is required']
	},
	adBanner: {
		type: String,
		required: [true, 'Ad banner is required']
	},
	description: {
		type: String,
		required: [true, 'Ad description is required']
	},
	adCategory: {
		type: String,
		required: [true, 'Ad category is required']
	},
	adFormat: {
		type: String,
		required: [true, 'Ad format is required']
	},
	targetAudience: {
		type: String,
		required: [true, 'Target audience is required']
	},
	startAt: { type: Date, required: [true, 'Start at is required'] },
	endAt: { type: Date, required: [true, 'End at is required'] },

	dailyBudget: { type: Number, cast: '{VALUE} is not a number', default: 0, required: [true, 'Daily budget is required'] },
	geoLocation: { type: String, required: [true, 'Geolocation is required'] },
	subscribePackage: { type: Object, required: [true, 'Geolocation is required'] },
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

AdvertiseSchema.plugin(mongooseAutpopulate);

const AdvertiseModel = model('Advertise', AdvertiseSchema);
export { AdvertiseModel };
