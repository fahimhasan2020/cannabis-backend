import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import bcrypt from 'bcrypt';
import _ from 'lodash';
import { RoleModel } from './RoleModel.js';
import { UserModel } from './UserModel.js';

const SALT_WORK_FACTOR = 10;

const VendorUserSchema = new Schema({
	role: {
		type: String,
		enum: {
			values: ['vendoruser'],
			message: '{VALUE} is not supported'
		},
		required: [true, 'Role Name is required']
	},
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'dispensaryName'] },
		required: [true, 'Vendor Id is required']
	},
	subRoleId: {
		type: Schema.Types.ObjectId,
		ref: RoleModel,
		autopopulate: true,
		required: [true, 'User Type is required']
	},
	firstName: {
		type: String,
		required: [true, 'First Name is required']
	},
	lastName: {
		type: String,
		required: [true, 'Last Name is required']
	},
	email: {
		type: String,
		unique: true,
		validate: [
			{
				validator: async function (email) {
					const user = await this.constructor.findOne({ email });
					if (user) {
						if (this.id === user.id) {
							return true;
						}
						return false;
					}
					return true;
				},
				message: (props) => 'Duplicate Email!.'
			},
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
		type: String
		// validate: {
		// 	validator: function (v) {
		// 		return /\d{3}-\d{3}-\d{4}/.test(v);
		// 	},
		// 	message: (props) => `${props.value} is not a valid phone number!`
		// }
	},
	status: {
		type: String,
		enum: {
			values: ['active', 'inactive', 'suspended', 'deleted'],
			message: 'Status can not be {VALUE}'
		},
		default: 'active',
		required: [true, 'Status is required'],
		index: true
	},

	lastLoginTime: {
		type: Date
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

VendorUserSchema.pre('save', function (next) {
	const user = this;
	if (!user.isModified('password')) return next();
	bcrypt.genSalt(SALT_WORK_FACTOR, function (err, salt) {
		if (err) return next(err);
		bcrypt.hash(user.password, salt, function (err, hash) {
			if (err) return next(err);
			user.password = hash;
			next();
		});
	});
});

VendorUserSchema.methods.comparePassword = function (candidatePassword, cb) {
	bcrypt.compare(candidatePassword, this.password, function (err, isMatch) {
		if (err) return cb(err);
		cb(null, isMatch);
	});
};

// eslint-disable-next-line no-unused-vars
function loadedAtPlugin(schema, options) {
	schema.method('toJSON', function toJSON() {
		const user = this.toObject();
		return _.omit(user, ['password', 'emailVerifiedToken', 'passwordResetToken', '__v']);
	});
}

VendorUserSchema.plugin(loadedAtPlugin);
VendorUserSchema.plugin(mongooseAutpopulate);

const VendorUserModel = model('VendorUser', VendorUserSchema);
export { VendorUserModel };
