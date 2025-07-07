import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';

const AddressSchema = new Schema({
	userId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		autopopulate: { select: ['_id', 'email', 'role'] }
	},
	streetNumber: {
		type: String,
		required: [true, 'Street Number is required']
	},
	state: {
		type: String,
		required: [true, 'State name is required']
	},
	county: {
		type: String
	},
	radius: {
		type: String
	},
	description: {
		type: String
	},
	defaultAddress: { type: Boolean, default: false },
	apartment: {
		type: String
	},
	google: {
		latitude: {
			type: String,
			required: [true, 'Latitude is required']
		},
		longitude: {
			type: String,
			required: [true, 'Longitude is required']
		},
		latitudeDelta: {
			type: String
		},
		longitudeDelta: {
			type: String
		}
	},
	name: {
		type: String,
		required: [true, 'Name is required']
	},
	phone: {
		type: String,
		// validate: {
		// 	validator: function (v) {
		// 		return /\d{3}-\d{3}-\d{4}/.test(v);
		// 	},
		// 	message: (props) => `${props.value} is not a valid phone number!`
		// },
		required: [true, 'Contact Number is required']
	},
	status: {
		type: String,
		enum: ['active', 'inactive', 'deleted'],
		default: 'active',
		required: [true, 'Status is required'],
		index: true
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

AddressSchema.plugin(mongooseAutpopulate);

const AddressModel = model('Address', AddressSchema);
export { AddressModel };
