import { Schema, model } from 'mongoose';

const PermissionSchema = new Schema({
	name: {
		type: String,
		unique: true,
		required: [true, 'Role Name is required']
	},
	feature: {
		type: [String],
		required: [true, 'Feature is required']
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

const PermissionModel = model('Permission', PermissionSchema);
export { PermissionModel };
