import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';

const SeedVendorSchema = new Schema({
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'fullName', 'phone', 'businessAddress', 'businessName', 'status', 'dob', 'storeType'] }
	},
	// businessName: {
	// 	type: String,
	// 	required: [true, 'Business name is required']
	// },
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
	// dob: {
	// 	type: Date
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
	// operationalHours: [
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Monday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Monday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Monday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Tuesday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Tuesday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Tuesday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Wednesday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Wednesday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Wednesday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Thursday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Thursday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Thursday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Friday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Friday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Friday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			default: false,
	// 			required: [true, 'Saturday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Saturday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Saturday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			default: false,
	// 			required: [true, 'Sunday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Sunday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Sunday End time is required'
	// 			]
	// 		}
	// 	}
	// ],
	// shippingInfo: {
	// 	isShippingInfo: {
	// 		type: Boolean,
	// 		required: [true, 'Shipping Info is required']
	// 	},
	// 	shippingDetails: {
	// 		type: String,
	// 		required: [
	// 			function () {
	// 				reoperationalHours: [
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Monday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Monday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Monday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Tuesday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Tuesday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Tuesday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Wednesday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Wednesday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Wednesday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Thursday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Thursday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Thursday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			required: [true, 'Friday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Friday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Friday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			default: false,
	// 			required: [true, 'Saturday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Saturday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Saturday End time is required'
	// 			]
	// 		}
	// 	},
	// 	{
	// 		isShopOpen: {
	// 			type: Boolean,
	// 			default: false,
	// 			required: [true, 'Sunday shop open status is required']
	// 		},
	// 		from: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Sunday Start time is required'
	// 			]
	// 		},
	// 		to: {
	// 			type: String,
	// 			required: [
	// 				function () {
	// 					return this.isShopOpen === true;
	// 				},
	// 				'Sunday End time is required'
	// 			]
	// 		}
	// 	}
	// ],turn this.shippingInfo.isShippingInfo === true;
	// 			},
	// 			'Shipping details is required'
	// 		]
	// 	}
	// },
	operationalHours: {
		type: [
			{
				isShopOpen: { type: Boolean },
				from: { type: String },
				to: { type: String }
			}
		]
	},
	deliveryHours: {
		type: [
			{
				isDeliveryOpen: { type: Boolean },
				from: { type: String },
				to: { type: String }
			}
		]
	},
	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

SeedVendorSchema.plugin(mongooseAutpopulate);
SeedVendorSchema.pre('findOneAndUpdate', async function (next) {
	const update = this.getUpdate();
	const vendorId = update.vendorId || this.getQuery().vendorId;

	if (!vendorId) return next(); // Skip if no vendorId is present

	const user = await UserModel.findById(vendorId);

	if (['local', 'hybrid'].includes(user?.storeType)) {
		const operationalHours = update.operationalHours;

		if (!operationalHours) {
			return next('Operational hours are required for local and hybrid store types.');
		}

		if (!Array.isArray(operationalHours) || operationalHours.length !== 7) {
			return next('Operational hours must be an array of 7 days.');
		}

		// Loop to validate each day's fields
		for (let i = 0; i < operationalHours.length; i++) {
			const day = operationalHours[i];
			if (typeof day.isShopOpen !== 'boolean') {
				return next(`isShopOpen must be a boolean for day index ${i}.`);
			}
			if (day.isShopOpen) {
				if (!day.from || !day.to) {
					return next(`Both "from" and "to" times are required for day index ${i} when shop is open.`);
				}
			}
		}
	}

	next();
});
SeedVendorSchema.pre('save', async function (next) {
	const update = this.getUpdate();
	const vendorId = update.vendorId || this.getQuery().vendorId;

	if (!vendorId) return next(); // Skip if no vendorId is present

	const user = await UserModel.findById(vendorId);

	if (['local', 'hybrid'].includes(user?.storeType)) {
		const operationalHours = update.operationalHours;

		if (!operationalHours) {
			return next('Operational hours are required for local and hybrid store types.');
		}

		if (!Array.isArray(operationalHours) || operationalHours.length !== 7) {
			return next('Operational hours must be an array of 7 days.');
		}

		// Loop to validate each day's fields
		for (let i = 0; i < operationalHours.length; i++) {
			const day = operationalHours[i];
			if (typeof day.isShopOpen !== 'boolean') {
				return next(`isShopOpen must be a boolean for day index ${i}.`);
			}
			if (day.isShopOpen) {
				if (!day.from || !day.to) {
					return next(`Both "from" and "to" times are required for day index ${i} when shop is open.`);
				}
			}
		}
	}

	next();
});
const SeedVendorModel = model('SeedVendor', SeedVendorSchema);
export { SeedVendorModel };
