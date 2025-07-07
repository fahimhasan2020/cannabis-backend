import { Schema, model } from 'mongoose';

const siteSettingSchema = new Schema({
	email: {
		type: String,
		validate: [
			{
				validator: function (v) {
					return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
						v
					);
				},
				message: (props) => `${props.value} is not a valid email!`
			}
		],
		required: [true, 'Email is required']
	},
	phone: {
		type: String,
		// validate: {
		// 	validator: function (v) {
		// 		return /\d{3}-\d{3}-\d{4}/.test(v);
		// 	},
		// 	message: (props) => `${props.value} is not a valid phone number!`
		// },
		required: [
			function () {
				return this.role === 'driver';
			},
			'Phone Number is required'
		]
	},
	initialDeliveryCharge: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	deliveryCharge: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	serviceFee: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	driverFee: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	vendorMonthlyFee: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	driverPaymentProcessingFee: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	orderTax: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		type: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		}
	},
	appCoupon: {
		amount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		maximumDiscountAmount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		minimumOrderAmount: {
			type: Number,
			cast: '{VALUE} is not a number',
			default: 0
		},
		discountType: {
			type: String,
			enum: ['fixed', 'percentage'],
			default: 'fixed'
		},
		code: {
			type: String
		}
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

const SiteSettingModel = model('SiteSetting', siteSettingSchema);
export { SiteSettingModel };
