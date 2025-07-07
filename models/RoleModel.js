import { Schema, model } from 'mongoose';
import { UserModel } from './UserModel.js';

const RoleSchema = new Schema({
	name: {
		type: String,
		unique: true,
		required: [true, 'Role Name is required']
	},
	vendorId: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		required: [true, 'VendorId is required']
	},
	permission: {
		type: [String],
		required: [true, 'Permission is required']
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

const RoleModel = model('Role', RoleSchema);
export { RoleModel };
