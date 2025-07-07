import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { UserModel } from '../../models/UserModel.js';

async function seedUser() {
	try {
		// Connect to the database
		await mongoose.connect(process.env.MONGODB_URL);
		const randomStoreType = () => {
			const options = ['local', 'hybrid', 'online'];
			return options[Math.floor(Math.random() * options.length)];
		};

		const usersToUpdate = await UserModel.find({
			role: { $in: ['accessories', 'seeds'] },
			storeType: { $exists: false }
		});

		console.log(`Found ${usersToUpdate.length} users without storeType.`);

		for (const user of usersToUpdate) {
			if (user.businessAddress && user.businessAddress._id) {
				user.businessAddress._id = new mongoose.Types.ObjectId(user.businessAddress._id.$oid);
			}
			user.storeType = randomStoreType();
			const data = await user.save(); // trigger validations/hooks if needed
		}

		console.log('Update complete.');
	} catch (err) {
		console.error('Error updating users:', err);
	} finally {
		await mongoose.disconnect();
	}
	//driver close

	console.log('Store Type updated successfully');

	// Close the database connection
	await mongoose.disconnect();
}

// Execute the admin seeder
seedUser()
	.then(() => {
		console.log('Store Type seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding', err);
		process.exit(1);
	});
