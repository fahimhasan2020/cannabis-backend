import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import bcrypt from 'bcrypt';
import _ from 'lodash';
import { ShopSubCategoryModel } from './ShopSubCategoryModel.js';

const SALT_WORK_FACTOR = 10;
const AddressSchema = new Schema({
	streetNumber: { type: String, required: [true, 'Street Number is required'] },
	state: { type: String, required: [true, 'State name is required'] },
	county: { type: String },
	apartment: { type: String },
	zip: { type: String },
	radius: { type: String },
	city: { type: String },
	google: {
		latitude: { type: String, required: [true, 'Latitude is required'] },
		longitude: { type: String, required: [true, 'Longitude is required'] },
		latitudeDelta: { type: String },
		longitudeDelta: { type: String }
	},
	formattedAddress: { type: String }
});

const UserSchema = new Schema({
	role: {
		type: [String],
		enum: {
			values: ['driver', 'customer', 'admin', 'cannabis', 'brand', 'accessories', 'seeds', 'smoke'],
			message: '{VALUE} role is not supported'
		},
		required: [true, 'Role Name is required']
	},
	performingRole: {
		type: String,
		enum: {
			values: ['driver', 'customer', 'admin', 'cannabis', 'brand', 'accessories', 'seeds', 'smoke'],
			message: '{VALUE} role is not supported'
		},
		required: [true, 'Performing Role Name is required']
	},
	fullName: { type: String, required: [true, 'Full Name is required'] },
	shopSubCategory: { type: Schema.Types.ObjectId, ref: ShopSubCategoryModel, autopopulate: true },
	email: {
		type: String,
		required: [true, 'Email is required'],
		validate: [
			{
				validator: async function (email) {
					const user = await this.constructor
						.findOne({
							email,
							status: { $in: ['pending', 'email_verified', 'document_submitted', 'approved', 'active'] }
						})
						.collation({ locale: 'en', strength: 2 });
					if (user) {
						return this.id === user.id;
					}
					return true;
				},
				message: (props) => 'Email already exists'
			},
			{
				validator: function (v) {
					return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
						v
					);
				},
				message: (props) => `${props.value} is not a valid email!`
			}
		]
	},
	password: {
		type: String,
		validate: {
			validator: function (v) {
				return /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/g.test(v);
			},
			message: () =>
				`Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character.`
		},
		required: [true, 'Password is required']
	},
	phone: {
		type: String,
		required: [
			function () {
				return this.role === 'driver';
			},
			'Phone Number is required'
		],
		unique: true
	},
	address: {
		type: AddressSchema,
		required: [
			function () {
				return ['customer', 'driver'].includes(this.performingRole);
			},
			'Address is required'
		]
	},
	verification: {
		code: { type: String },
		status: { type: String, enum: ['active', 'inactive'], default: 'active' },
		via: { type: String, enum: ['email', 'sms'], default: 'email' },
		expiredAt: { type: Date, default: +new Date() + 5 * 60 * 60 * 1000 }
	},
	todayDeliver: { type: Number, cast: '{VALUE} is not a number' },
	totalDeliver: { type: Number, cast: '{VALUE} is not a number' },
	totalPickup: { type: Number, cast: '{VALUE} is not a number' },
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: 'User',
		autopopulate: { select: ['_id', 'email', 'fullName', 'phone', 'address', 'status', 'dob'] }
	},
	balance: { type: Number, cast: '{VALUE} is not a number', default: 0 },
	status: {
		type: String,
		enum: {
			values: ['pending', 'email_verified', 'document_submitted', 'approved', 'rejected', 'active', 'inactive', 'deleted', 'banned'],
			message: 'Status can not be {VALUE}'
		},
		default: 'pending',
		required: [true, 'Status is required'],
		index: true
	},
	driverStatus: {
		type: String,
		enum: {
			values: ['active', 'inactive', 'busy'],
			message: 'Status can not be {VALUE}'
		}
	},
	isChangePasswordRequired: { type: Boolean, default: false },
	termsAndCondition: {
		generalTermsOfService: { type: Boolean, default: false },
		marketPlaceOfService: { type: Boolean, default: false },
		isOrderViaDroppzPlatform: { type: Boolean, default: false },
		isViaDeliveryOwnPlatform: { type: Boolean, default: false },
		isViaDeliveryDroppzPlatform: { type: Boolean, default: false }
	},
	step: { type: Number, cast: '{VALUE} is not a number', default: 0 },
	isAeropaySetup: { type: Boolean, default: false },
	accessToken: { type: String },
	businessName: {
		type: String,
		required: [
			function () {
				return ['cannabis', 'seeds', 'accessories'].includes(this.performingRole);
			},
			'Business Name is required for cannabis, seeds, and accessories roles.'
		]
	},
	storeType: {
		type: String,
		required: [
			function () {
				return ['accessories', 'seeds'].includes(this.performingRole);
			},
			'Store Type is required for accessories and seeds vendors.'
		],
		enum: {
			values: ['local', 'hybrid', 'online'],
			message: 'Wrong store type.'
		}
	},
	businessAddress: {
		type: AddressSchema,
		required: [
			function () {
				const { performingRole, storeType } = this;
				if (performingRole === 'cannabis') return true;
				if (['accessories', 'seeds'].includes(performingRole)) {
					return ['local', 'hybrid'].includes(storeType);
				}
				return false;
			},
			'Business Address is required.'
		]
	},
	loggedInDevices: {
		type: [
			{
				fcmToken: { type: String },
				refreshToken: { type: String },
				status: { type: String, enum: ['active', 'inactive'], default: 'active' }
			}
		],
		default: []
	},
	lastLoginTime: { type: Date },
	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

UserSchema.pre('save', function (next) {
	const user = this;
	if (!user.isModified('password')) return next();
	if (user.performingRole === 'cannabis') {
		user.totalDeliver = 0;
		user.totalPickup = 0;
	} else if (user.performingRole === 'driver') {
		user.totalDeliver = 0;
		user.todayDeliver = 0;
		user.driverStatus = 'active';
	}
	bcrypt.genSalt(SALT_WORK_FACTOR, function (err, salt) {
		if (err) return next(err);
		bcrypt.hash(user.password, salt, function (err, hash) {
			if (err) return next(err);
			user.password = hash;
			next();
		});
	});
});

UserSchema.methods.comparePassword = function (candidatePassword, cb) {
	bcrypt.compare(candidatePassword, this.password, function (err, isMatch) {
		if (err) return cb(err);
		cb(null, isMatch);
	});
};

function loadedAtPlugin(schema, options) {
	schema.method('toJSON', function toJSON() {
		const user = this.toObject();
		return _.omit(user, ['password', 'emailVerifiedToken', 'passwordResetToken', '__v']);
	});
}

UserSchema.plugin(loadedAtPlugin);
UserSchema.plugin(mongooseAutpopulate);

// UserSchema.index({ email: 1 }, { unique: true, collation: { locale: 'en', strength: 3 } });

const UserModel = model('User', UserSchema);
export { UserModel };
