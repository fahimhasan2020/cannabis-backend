import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { WithdrawModel } from '../models/WithdrawModel.js';
import { UserModel } from '../models/UserModel.js';

async function seedWithdrawRequest() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	await WithdrawModel.deleteMany();
	const driver = await UserModel.find({ status: 'active', performingRole: 'driver' });
	const paymentMethod = {
		name: 'Chime Bank Limited',
		accountNumber: '4242424242424242'
	};

	for (let i = 0; i < 20; i++) {
		const amount = (i + 1) * 5;
		const user = await UserModel.findOneAndUpdate(
			{
				_id: driver[i]._id,
				balance: { $gte: amount, $ne: 0 },
				status: 'active'
			},
			{ $inc: { balance: -amount } }
		);

		if (!user) {
			console.error('Insufficient Balance');
		}
		if (user) {
			const insertVal = {
				withdrawAmount: amount,
				userId: user?._id,
				paymentMethod
			};
			await new WithdrawModel(insertVal).save();
		}
	}
}

// Execute the admin seeder
seedWithdrawRequest()
	.then(() => {
		console.log('Withdraw request seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding Product:', err);
		process.exit(1);
	});
