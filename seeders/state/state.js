import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();

import StateModel from '../../models/StateModel.js'; // Adjust path to your State model

const states = [
	{ stateCode: 'AL', stateName: 'Alabama' },
	{ stateCode: 'AK', stateName: 'Alaska' },
	{ stateCode: 'AZ', stateName: 'Arizona' },
	{ stateCode: 'AR', stateName: 'Arkansas' },
	{ stateCode: 'CA', stateName: 'California' },
	{ stateCode: 'CO', stateName: 'Colorado' },
	{ stateCode: 'CT', stateName: 'Connecticut' },
	{ stateCode: 'DE', stateName: 'Delaware' },
	{ stateCode: 'DC', stateName: 'District of Columbia' },
	{ stateCode: 'FL', stateName: 'Florida' },
	{ stateCode: 'GA', stateName: 'Georgia' },
	{ stateCode: 'HI', stateName: 'Hawaii' },
	{ stateCode: 'ID', stateName: 'Idaho' },
	{ stateCode: 'IL', stateName: 'Illinois' },
	{ stateCode: 'IN', stateName: 'Indiana' },
	{ stateCode: 'IA', stateName: 'Iowa' },
	{ stateCode: 'KS', stateName: 'Kansas' },
	{ stateCode: 'KY', stateName: 'Kentucky' },
	{ stateCode: 'LA', stateName: 'Louisiana' },
	{ stateCode: 'ME', stateName: 'Maine' },
	{ stateCode: 'MD', stateName: 'Maryland' },
	{ stateCode: 'MA', stateName: 'Massachusetts' },
	{ stateCode: 'MI', stateName: 'Michigan' },
	{ stateCode: 'MN', stateName: 'Minnesota' },
	{ stateCode: 'MS', stateName: 'Mississippi' },
	{ stateCode: 'MO', stateName: 'Missouri' },
	{ stateCode: 'MT', stateName: 'Montana' },
	{ stateCode: 'NE', stateName: 'Nebraska' },
	{ stateCode: 'NV', stateName: 'Nevada' },
	{ stateCode: 'NH', stateName: 'New Hampshire' },
	{ stateCode: 'NJ', stateName: 'New Jersey' },
	{ stateCode: 'NM', stateName: 'New Mexico' },
	{ stateCode: 'NY', stateName: 'New York' },
	{ stateCode: 'NC', stateName: 'North Carolina' },
	{ stateCode: 'ND', stateName: 'North Dakota' },
	{ stateCode: 'OH', stateName: 'Ohio' },
	{ stateCode: 'OK', stateName: 'Oklahoma' },
	{ stateCode: 'OR', stateName: 'Oregon' },
	{ stateCode: 'PA', stateName: 'Pennsylvania' },
	{ stateCode: 'PR', stateName: 'Puerto Rico' },
	{ stateCode: 'RI', stateName: 'Rhode Island' },
	{ stateCode: 'SC', stateName: 'South Carolina' },
	{ stateCode: 'SD', stateName: 'South Dakota' },
	{ stateCode: 'TN', stateName: 'Tennessee' },
	{ stateCode: 'TX', stateName: 'Texas' },
	{ stateCode: 'UT', stateName: 'Utah' },
	{ stateCode: 'VT', stateName: 'Vermont' },
	{ stateCode: 'VA', stateName: 'Virginia' },
	{ stateCode: 'WA', stateName: 'Washington' },
	{ stateCode: 'WV', stateName: 'West Virginia' },
	{ stateCode: 'WI', stateName: 'Wisconsin' },
	{ stateCode: 'WY', stateName: 'Wyoming' }
];

async function upsertStates() {
	try {
		await mongoose.connect(process.env.MONGODB_URL);
		console.log('Database connected successfully');

		for (const state of states) {
			const existing = await StateModel.findOne({ stateCode: state.stateCode });
			if (existing) {
				await StateModel.updateOne({ _id: existing._id }, { $set: { stateCode: state.stateCode, stateName: state.stateName } });
				console.log(`Updated: ${state.stateCode} - ${state.stateName}`);
			} else {
				await StateModel.create(state);
				console.log(`Inserted: ${state.stateCode} - ${state.stateName}`);
			}
		}

		console.log('States seeding completed');
	} catch (error) {
		console.error('Error seeding states:', error);
	} finally {
		await mongoose.disconnect();
		console.log('Database connection closed');
	}
}

upsertStates()
	.then(() => {
		console.log('State seeder finished');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Seeder failed:', err);
		process.exit(1);
	});
