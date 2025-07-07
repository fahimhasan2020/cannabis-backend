import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';
import { PaymentMethodModel } from './PaymentMethodModel.js';
import _ from 'lodash';
import { createOrAssignUser } from '../controllers/AeropayUserAccount.js';
import Obj from 'mongoose';
const ObjectId = Obj.Types.ObjectId;
const CustomerSchema = new Schema({
	payment: {
		type: Schema.Types.ObjectId,
		ref: PaymentMethodModel,
		default: null,
		autopopulate: { select: ['_id', 'name', 'accountNumber'] }
	},
	customer: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'fullName', 'phone', 'address', 'status', 'dob'] }
	},
	preferredDeliverInstruction: {
		type: String
	},
	marijuanaCardNumber: {
		type: String
	},
	dob: {
		type: Date
	},
	documentType: {
		type: String
	},
	profilePic: {
		type: String
	},
	governmentIssuedId: {
		type: Object
	},
	documentFront: {
		type: String,
		required: [true, 'Government ID Front side image is required.']
	},
	verifiedDocumentNumber: {
		type: String
		// unique: true
	},
	documentBack: {
		type: String,
		required: [true, 'Government ID back side image is required.']
	},

	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});
function loadedAtPlugin(schema, options) {
	schema.method('toJSON', function toJSON() {
		const customer = this.toObject();
		return _.omit(customer, ['governmentIssuedId']);
	});
}
CustomerSchema.post('save', async function (next) {
	const user = await UserModel.findOneAndUpdate({ _id: new ObjectId(this?.customer?._id) }, { status: 'active' });
	const admin = await UserModel.findOne({ performingRole: 'admin' });

	if (admin) {
		await createOrAssignUser(
			user?.fullName?.split(' ').slice(0, -1).join(' '),
			user?.fullName?.split(' ').slice(-1).join(' '),
			user?.email,
			user?.phone,
			'consumer',
			user?._id,
			admin._id
		);
	}
});
CustomerSchema.plugin(loadedAtPlugin);
CustomerSchema.plugin(mongooseAutpopulate);

const CustomerModel = model('Customer', CustomerSchema);
export { CustomerModel };
