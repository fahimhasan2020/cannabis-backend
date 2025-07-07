import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';

const CannabisVendorSchema = new Schema({
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'fullName', 'phone', 'businessAddress', 'businessName', 'status', 'dob'] }
	},

	// licenseNumber: {
	// 	type: String,
	// 	required: [true, 'License number is required']
	// },
	// taxIdNumber: {
	// 	type: String,
	// 	required: [true, 'Tax ID number is required']
	// },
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
	// businessAddress: {
	// 	city: {
	// 		type: String,
	// 		required: [true, 'Business city is required']
	// 	},
	// 	state: {
	// 		type: String,
	// 		required: [true, 'Business state is required']
	// 	},
	// 	street: {
	// 		type: String,
	// 		required: [true, 'Business street is required']
	// 	},
	// 	zip: {
	// 		type: String,
	// 		required: [true, 'Business zip code is required']
	// 	},
	// 	formattedAddress: {
	// 		type: String
	// 		// required: [true, 'Apartment Number is required']
	// 	}
	// },
	// contactPerson: {
	// 	city: {
	// 		type: String
	// 		// required: [true, 'Contact person city is required']
	// 	},
	// 	state: {
	// 		type: String
	// 		// required: [true, 'Contact person state is required']
	// 	},
	// 	street: {
	// 		type: String
	// 		// required: [true, 'Contact person street is required']
	// 	},
	// 	zip: {
	// 		type: String
	// 		// required: [true, 'Contact person zip is required']
	// 	},
	// 	apartment: {
	// 		type: String
	// 		// required: [true, 'Contact person apartment is required']
	// 	},
	// 	name: {
	// 		type: String,
	// 		required: [true, 'Contact person name is required']
	// 	},
	// 	phone: {
	// 		type: String,
	// 		// validate: {
	// 		// 	validator: function (v) {
	// 		// 		return /\d{3}-\d{3}-\d{4}/.test(v);
	// 		// 	},
	// 		// 	message: (props) => `Contact person ${props.value} is not a valid phone number!`
	// 		// },
	// 		required: [true, 'Contact person phone number is required']
	// 	}
	// },
	// businessPhone: {
	// 	type: String,
	// 	// validate: {
	// 	// 	validator: function (v) {
	// 	// 		return /\d{3}-\d{3}-\d{4}/.test(v);
	// 	// 	},
	// 	// 	message: (props) => `Business phone ${props.value} is not a valid phone number!`
	// 	// },
	// 	required: [true, 'Business phone number is required']
	// },
	// userName: {
	// 	type: String
	// },
	// dob: {
	// 	type: Date
	// },
	operationalHours: [
		{
			isShopOpen: {
				type: Boolean,
				required: [true, 'Monday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Monday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Monday End time is required'
				]
			}
		},
		{
			isShopOpen: {
				type: Boolean,
				required: [true, 'Tuesday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Tuesday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Tuesday End time is required'
				]
			}
		},
		{
			isShopOpen: {
				type: Boolean,
				required: [true, 'Wednesday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Wednesday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Wednesday End time is required'
				]
			}
		},
		{
			isShopOpen: {
				type: Boolean,
				required: [true, 'Thursday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Thursday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Thursday End time is required'
				]
			}
		},
		{
			isShopOpen: {
				type: Boolean,
				required: [true, 'Friday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Friday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Friday End time is required'
				]
			}
		},
		{
			isShopOpen: {
				type: Boolean,
				default: false,
				required: [true, 'Saturday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Saturday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Saturday End time is required'
				]
			}
		},
		{
			isShopOpen: {
				type: Boolean,
				default: false,
				required: [true, 'Sunday shop open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Sunday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isShopOpen === true;
					},
					'Sunday End time is required'
				]
			}
		}
	],
	deliveryHours: [
		{
			isDeliveryOpen: {
				type: Boolean,
				required: [true, 'Monday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Monday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Monday End time is required'
				]
			}
		},
		{
			isDeliveryOpen: {
				type: Boolean,
				required: [true, 'Tuesday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Tuesday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Tuesday End time is required'
				]
			}
		},
		{
			isDeliveryOpen: {
				type: Boolean,
				required: [true, 'Wednesday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Wednesday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Wednesday End time is required'
				]
			}
		},
		{
			isDeliveryOpen: {
				type: Boolean,
				required: [true, 'Thursday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Thursday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Thursday End time is required'
				]
			}
		},
		{
			isDeliveryOpen: {
				type: Boolean,
				required: [true, 'Friday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Friday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Friday End time is required'
				]
			}
		},
		{
			isDeliveryOpen: {
				type: Boolean,
				default: false,
				required: [true, 'Saturday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Saturday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Saturday End time is required'
				]
			}
		},
		{
			isDeliveryOpen: {
				type: Boolean,
				default: false,
				required: [true, 'Sunday delivery open status is required']
			},
			from: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Sunday Start time is required'
				]
			},
			to: {
				type: String,
				required: [
					function () {
						return this.isDeliveryOpen === true;
					},
					'Sunday End time is required'
				]
			}
		}
	],

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});
CannabisVendorSchema.index({ 'vendorId.businessAddress.google': '2dsphere' });

CannabisVendorSchema.plugin(mongooseAutpopulate);

const CannabisVendorModel = model('CannabisVendor', CannabisVendorSchema);
export { CannabisVendorModel };
