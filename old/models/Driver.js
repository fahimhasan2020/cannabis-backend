import { Schema, model } from 'mongoose';
import mongooseAutpopulate from 'mongoose-autopopulate';
import { UserModel } from './UserModel.js';
import { PaymentMethodModel } from './PaymentMethodModel.js';

const driverSchema = new Schema({
	payment: {
		type: Schema.Types.ObjectId,
		ref: PaymentMethodModel,
		default: null,
		autopopulate: { select: ['_id', 'name', 'accountNumber'] }
	},
	driver: {
		type: Schema.Types.ObjectId,
		ref: UserModel,
		unique: true,
		autopopulate: { select: ['_id', 'email', 'fullName', 'phone', 'address', 'status', 'dob'] }
	},
	drivingLicenseNumber: {
		type: String,
		required: [true, 'Driver license number is required']
	},
	dob: {
		type: Date
	},
	licensePlateNumber: {
		type: String,
		required: [true, 'License plate number is required']
	},
	proofOfInsurance: {
		type: String,
		required: [true, 'Proof of insurance is required']
	},
	proofOfVehicle: {
		type: String,
		required: [true, 'Proof of vehicle is required']
	},
	backgroundCheckAuthorization: {
		type: String,
		required: [true, 'Background check authorization is required']
	},
	governmentIssuedLicenseId: {
		type: String,
		required: [true, 'Government issued license id is required']
	},
	vehicleModel: {
		type: String,
		required: [true, 'Vehicle model is required']
	},
	vehicleManufacturer: {
		type: String,
		required: [true, 'Vehicle manufacturer is required']
	},
	vehicleColor: {
		type: String,
		required: [true, 'Vehicle color is required']
	},
	vin: {
		type: String,
		required: [true, 'VIN (Vehicle Identification Number) is required']
	},
	vehicleRegistration: {
		type: String,
		required: [true, 'Vehicle registration document is required']
	},
	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

driverSchema.plugin(mongooseAutpopulate);

const DriverModel = model('Driver', driverSchema);
export { DriverModel };
