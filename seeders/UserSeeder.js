import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
dotenv.config();
import { UserModel } from '../models/UserModel.js';
import randomProfile from 'random-profile-generator';
import { CannabisVendorModel } from '../models/CannabisVendor.js';
import { BrandsVendorModel } from '../models/BrandsVendor.js';
import { AccessoriesVendorModel } from '../models/AccessoriesVendor.js';
import { SmokeVendorModel } from '../models/SmokeVendor.js';
import { SeedVendorModel } from '../models/SeedVendor.js';
import { CustomerModel } from '../models/Customer.js';
import { PaymentMethodModel } from '../models/PaymentMethodModel.js';
import { DriverModel } from '../models/Driver.js';
import { customAlphabet } from 'nanoid';
import { AeroPayMerchantAccountSettingModel } from '../models/AeroPayMerchantAccountSetting.js';
import { AeropayUserAccount } from '../models/AeroPayUserAccount.js';
import { PaymentProcessingModel } from '../models/PaymentProcessingModel.js';
const nanoid = customAlphabet('1234567890', 8);

async function seedUser() {
	// Connect to the database
	await mongoose.connect(process.env.MONGODB_URL);
	await UserModel.deleteMany();
	await CannabisVendorModel.deleteMany();
	await BrandsVendorModel.deleteMany();
	await AccessoriesVendorModel.deleteMany();
	await SmokeVendorModel.deleteMany();
	await SeedVendorModel.deleteMany();
	await CustomerModel.deleteMany();
	await DriverModel.deleteMany();
	await PaymentMethodModel.deleteMany();
	await AeroPayMerchantAccountSettingModel.deleteMany();
	await AeropayUserAccount.deleteMany();
	await PaymentProcessingModel.deleteMany();
	//Vendor Data
	const vendor = {
		fullName: 'John Doe',
		phone: '1731554290',
		email: 'vendor@cannabis.com',
		password: 'Password@321',
		role: ['cannabis'],
		performingRole: 'cannabis',
		businessName: 'Lx Pharma',
		businessAddress: {
			streetNumber: 100, //required
			state: 'Michigan', //required
			apartment: '10/A', //optional
			city: 'Michigan',
			zip: '10000',
			google: {
				latitude: 37.7749, //required
				longitude: -122.4194, //required
				latitudeDelta: 0.01, // optional
				longitudeDelta: 0.01 // optional
			},
			formattedAddress: '100 County Rd 10A, Norwich, NY 13815, USA'
		},
		termsAndCondition: {
			generalTermsOfService: false,
			marketPlaceOfService: false,
			isOrderViaDroppzPlatform: true,
			isViaDeliveryOwnPlatform: true,
			isViaDeliveryDroppzPlatform: true
		},
		status: 'active',
		lastLoginTime: new Date()
	};
	const cannabisAndVendor = {
		// businessName: 'Lx Pharma',
		// licenseNumber: '1231231231231',
		// dob: '2000-06-06T04:51:19.000+00:00',
		// taxIdNumber: '435353453',
		// businessAddress: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001'
		// },
		// contactPerson: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001',
		// 	apartment: '12/A',
		// 	name: 'Alex',
		// 	phone: '1731581358'
		// },
		// businessPhone: '1731581988',
		operationalHours: [
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		],
		deliveryHours: [
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: false
			},
			{
				isDeliveryOpen: false
			}
		]
	};

	//Admin Data
	const admin = {
		fullName: 'John Richard',
		phone: '1731536588',
		email: 'admin@cannabis.com',
		password: 'Password@321',
		dob: '2000-06-06T04:51:19.000+00:00',
		role: ['admin'],
		performingRole: 'admin',
		address: {
			streetNumber: 100,
			state: 'Michigan',
			apartment: '10/A',
			google: {
				latitude: 37.7749,
				longitude: -122.4194,
				latitudeDelta: 0.01,
				longitudeDelta: 0.01
			}
		},
		status: 'active',
		lastLoginTime: new Date()
	};

	//Brand Vendor
	const brand = {
		fullName: 'John Doe',
		phone: '1732431988',
		email: 'brand@cannabis.com',
		password: 'Password@321',
		role: ['brand'],
		performingRole: 'brand',
		businessName: 'Better Pharma',
		businessAddress: {
			streetNumber: 100, //required
			state: 'Michigan', //required
			apartment: '10/A', //optional
			city: 'Michigan',
			zip: '10000',
			google: {
				latitude: 37.7749, //required
				longitude: -122.4194, //required
				latitudeDelta: 0.01, // optional
				longitudeDelta: 0.01 // optional
			},
			formattedAddress: '100 County Rd 10A, Norwich, NY 13815, USA'
		},
		status: 'active',
		lastLoginTime: new Date()
	};
	const brandAndVendor = {
		// businessName: 'Lx Pharma',
		// licenseNumber: '1231231231231',
		// taxIdNumber: '435353453',
		// dob: '2000-06-06T04:51:19.000+00:00',
		// businessAddress: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001'
		// },
		// contactPerson: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001',
		// 	apartment: '12/A',
		// 	name: 'Alex',
		// 	phone: '1731581988'
		// },
		// businessPhone: '1731581988',
		operationalHours: [
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		]
	};

	//Accessories Vendor
	const accessories = {
		fullName: 'John Doe',
		phone: '1231557988',
		email: 'accessories@cannabis.com',
		password: 'Password@321',
		role: ['accessories'],
		performingRole: 'accessories',
		businessName: 'New Luxurious Pharma',
		businessAddress: {
			streetNumber: 100, //required
			state: 'Michigan', //required
			apartment: '10/A', //optional
			city: 'Michigan',
			zip: '10000',
			google: {
				latitude: 37.7749, //required
				longitude: -122.4194, //required
				latitudeDelta: 0.01, // optional
				longitudeDelta: 0.01 // optional
			},
			formattedAddress: '100 County Rd 10A, Norwich, NY 13815, USA'
		},
		status: 'active',
		lastLoginTime: new Date()
	};
	const accessoriesAndVendor = {
		// businessName: 'Accessories Shop',
		// licenseNumber: '1231231231231',
		// taxIdNumber: '435353453',
		// dob: '2000-06-06T04:51:19.000+00:00',
		// businessAddress: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001'
		// },
		// contactPerson: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001',
		// 	apartment: '12/A',
		// 	name: 'Alex',
		// 	phone: '1731581988'
		// },
		// businessPhone: '1731581988',
		operationalHours: [
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		],
		deliveryHours: [
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isDeliveryOpen: false
			},
			{
				isDeliveryOpen: false
			}
		],
		// shippingInfo: {
		// 	isShippingInfo: 'true', // if true, then shipping details is required
		// 	shippingDetails: 'Get product at your desktop'
		// },
		website: 'https:abc.cannabis.com'
	};

	//Smoke Shop Vendor
	// const smoke = {
	// 	fullName: 'John Doe',
	// 	phone: '1731581988',
	// 	email: 'smoke@cannabis.com',
	// 	password: 'Password@321',
	// 	dob: '2000-06-06T04:51:19.000+00:00',
	// 	role: ['smoke'],
	// 	performingRole: 'smoke',
	// 	address: {
	// 		streetNumber: 100,
	// 		state: 'Michigan',
	// 		apartment: '10/A',
	// 		google: {
	// 			latitude: 37.7749,
	// 			longitude: -122.4194,
	// 			latitudeDelta: 0.01,
	// 			longitudeDelta: 0.01
	// 		}
	// 	},
	// 	status: 'active',
	// 	lastLoginTime: new Date()
	// };
	// const smokeAndVendor = {
	// 	businessName: 'Smoke Shop',
	// 	licenseNumber: '1231231231231',
	// 	taxIdNumber: '435353453',
	// 	businessAddress: {
	// 		city: 'Michigan',
	// 		state: 'Michigan',
	// 		street: '19 Mile Road',
	// 		zip: '48001'
	// 	},
	// 	contactPerson: {
	// 		city: 'Michigan',
	// 		state: 'Michigan',
	// 		street: '19 Mile Road',
	// 		zip: '48001',
	// 		apartment: '12/A',
	// 		name: 'Alex',
	// 		phone: '1731581988'
	// 	},
	// 	businessPhone: '1731581988',
	// 	operationalHours: [
	// 		{
	// 			isShopOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isShopOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isShopOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isShopOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isShopOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isShopOpen: false
	// 		},
	// 		{
	// 			isShopOpen: false
	// 		}
	// 	],
	// 	deliveryHours: [
	// 		{
	// 			isDeliveryOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isDeliveryOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isDeliveryOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isDeliveryOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isDeliveryOpen: true,
	// 			from: '8:00 AM',
	// 			to: '10:00 AM'
	// 		},
	// 		{
	// 			isDeliveryOpen: false
	// 		},
	// 		{
	// 			isDeliveryOpen: false
	// 		}
	// 	],
	// 	// shippingInfo: {
	// 	// 	isShippingInfo: 'true', // if true, then shipping details is required
	// 	// 	shippingDetails: 'Get product at your desktop'
	// 	// },
	// 	website: 'https:abc.cannabis.com'
	// };

	//Seed Shop Vendor
	const seed = {
		fullName: 'John Doe',
		phone: '1254545668',
		email: 'seed@cannabis.com',
		password: 'Password@321',
		dob: '2000-06-06T04:51:19.000+00:00',
		role: ['seeds'],
		performingRole: 'seeds',
		businessName: 'Glorious Seed Pharma',
		businessAddress: {
			streetNumber: 100, //required
			state: 'Michigan', //required
			apartment: '10/A', //optional
			city: 'Michigan',
			zip: '10000',
			google: {
				latitude: 37.7749, //required
				longitude: -122.4194, //required
				latitudeDelta: 0.01, // optional
				longitudeDelta: 0.01 // optional
			},
			formattedAddress: '100 County Rd 10A, Norwich, NY 13815, USA'
		},
		status: 'active',
		lastLoginTime: new Date()
	};
	const seedAndVendor = {
		// businessName: 'Seed Pharma',
		// licenseNumber: '1231231231231',
		// taxIdNumber: '435353453',
		// dob: '2000-06-06T04:51:19.000+00:00',
		// businessAddress: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001'
		// },
		// contactPerson: {
		// 	city: 'Michigan',
		// 	state: 'Michigan',
		// 	street: '19 Mile Road',
		// 	zip: '48001',
		// 	apartment: '12/A',
		// 	name: 'Alex',
		// 	phone: '1731581988'
		// },
		// businessPhone: '1731581988',
		// shippingInfo: {
		// 	isShippingInfo: 'true', // if true, then shipping details is required
		// 	shippingDetails: 'Get product at your desktop'
		// },
		operationalHours: [
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: true,
				from: '8:00 AM',
				to: '10:00 AM'
			},
			{
				isShopOpen: false
			},
			{
				isShopOpen: false
			}
		],
		website: 'https:abc.cannabis.com'
	};

	//Customer Data
	const customer = {
		fullName: 'David Luis',
		phone: '17313432988',
		email: 'client@cannabis.com',
		password: 'Password@321',
		dob: '2000-06-06T04:51:19.000+00:00',
		role: ['customer'],
		performingRole: 'customer',
		address: {
			streetNumber: 100,
			state: 'Michigan',
			apartment: '10/A',
			google: {
				latitude: 37.7749,
				longitude: -122.4194,
				latitudeDelta: 0.01,
				longitudeDelta: 0.01
			}
		},
		status: 'active',
		lastLoginTime: new Date()
	};
	const customerRegisterData = {
		payment: {
			name: 'X Bank',
			accountNumber: '4242424242424242'
		}, //Optional Field
		preferredDeliverInstruction: 'Dont Call me at Night', //Optional Field
		marijuanaCardNumber: '12345678', //Optional Field
		profilePic: '1726133868937-john-doe.jpg', //Optional Field
		governmentIssuedId: {
			address1: [
				{
					value: '2900 APALACHEE PKWY',
					confidence: 0.897,
					source: 'visual',
					index: 0,
					inputBox: [
						[99, 65],
						[179, 65],
						[179, 79],
						[99, 79]
					]
				},
				{
					value: '2900 APALACHEE PKWY',
					confidence: 0.897,
					source: 'visual',
					index: 1,
					inputBox: [
						[99, 65],
						[179, 65],
						[179, 79],
						[99, 79]
					]
				}
			],
			address2: [
				{
					value: 'TALLAHASSEE, FL',
					confidence: 0.887,
					source: 'visual',
					index: 0,
					inputBox: [
						[100, 72],
						[176, 72],
						[176, 85],
						[100, 85]
					]
				},
				{
					value: 'TALLAHASSEE, FL',
					confidence: 0.887,
					source: 'visual',
					index: 1,
					inputBox: [
						[100, 72],
						[176, 72],
						[176, 85],
						[100, 85]
					]
				}
			],
			age: [
				{
					value: '41',
					confidence: 0.987,
					source: 'visual',
					index: 0,
					inputBox: [
						[122, 83],
						[122, 94],
						[169, 94],
						[169, 83]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				},
				{
					value: '41',
					confidence: 0.987,
					source: 'visual',
					index: 1,
					inputBox: [
						[122, 83],
						[122, 94],
						[169, 94],
						[169, 83]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				}
			],
			countryFull: [
				{
					value: 'United States',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'United States',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			countryIso2: [
				{
					value: 'US',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'US',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			countryIso3: [
				{
					value: 'USA',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'USA',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			daysFromIssue: [
				{
					value: '2620',
					confidence: 0.976,
					source: 'visual',
					index: 0,
					inputBox: [
						[120, 126],
						[120, 136],
						[162, 136],
						[162, 126]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				},
				{
					value: '2620',
					confidence: 0.976,
					source: 'visual',
					index: 1,
					inputBox: [
						[120, 126],
						[120, 136],
						[162, 136],
						[162, 126]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				}
			],
			daysToExpiry: [
				{
					value: '352',
					confidence: 0.649,
					source: 'visual',
					index: 0,
					inputBox: [
						[121, 93],
						[121, 103],
						[163, 103],
						[163, 93]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				},
				{
					value: '352',
					confidence: 0.649,
					source: 'visual',
					index: 1,
					inputBox: [
						[121, 93],
						[121, 103],
						[163, 103],
						[163, 93]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				}
			],
			dob: [
				{
					value: '1983-10-10',
					confidence: 0.987,
					source: 'visual',
					index: 0,
					inputBox: [
						[122, 83],
						[122, 94],
						[169, 94],
						[169, 83]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				},
				{
					value: '1983-10-10',
					confidence: 0.987,
					source: 'visual',
					index: 1,
					inputBox: [
						[122, 83],
						[122, 94],
						[169, 94],
						[169, 83]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				}
			],
			dobDay: [
				{
					value: '10',
					confidence: 0.987,
					source: 'visual',
					index: 0,
					inputBox: [
						[122, 83],
						[169, 83],
						[169, 94],
						[122, 94]
					]
				},
				{
					value: '10',
					confidence: 0.987,
					source: 'visual',
					index: 1,
					inputBox: [
						[122, 83],
						[169, 83],
						[169, 94],
						[122, 94]
					]
				}
			],
			dobMonth: [
				{
					value: '10',
					confidence: 0.987,
					source: 'visual',
					index: 0,
					inputBox: [
						[122, 83],
						[169, 83],
						[169, 94],
						[122, 94]
					]
				},
				{
					value: '10',
					confidence: 0.987,
					source: 'visual',
					index: 1,
					inputBox: [
						[122, 83],
						[169, 83],
						[169, 94],
						[122, 94]
					]
				}
			],
			dobYear: [
				{
					value: '1983',
					confidence: 0.987,
					source: 'visual',
					index: 0,
					inputBox: [
						[122, 83],
						[169, 83],
						[169, 94],
						[122, 94]
					]
				},
				{
					value: '1983',
					confidence: 0.987,
					source: 'visual',
					index: 1,
					inputBox: [
						[122, 83],
						[169, 83],
						[169, 94],
						[122, 94]
					]
				}
			],
			documentNumber: [
				{
					value: 'D123-456-83-789-0',
					confidence: 0.989,
					source: 'visual',
					index: 0,
					inputBox: [
						[116, 37],
						[179, 37],
						[179, 53],
						[116, 53]
					]
				},
				{
					value: 'D123-456-83-789-0',
					confidence: 0.989,
					source: 'visual',
					index: 1,
					inputBox: [
						[116, 37],
						[179, 37],
						[179, 53],
						[116, 53]
					]
				}
			],
			documentSide: [
				{
					value: 'FRONT',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'FRONT',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			documentType: [
				{
					value: 'D',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'D',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			expiry: [
				{
					value: '2025-10-10',
					confidence: 0.649,
					source: 'visual',
					index: 0,
					inputBox: [
						[121, 93],
						[121, 103],
						[163, 103],
						[163, 93]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				},
				{
					value: '2025-10-10',
					confidence: 0.649,
					source: 'visual',
					index: 1,
					inputBox: [
						[121, 93],
						[121, 103],
						[163, 103],
						[163, 93]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				}
			],
			expiryDay: [
				{
					value: '10',
					confidence: 0.649,
					source: 'visual',
					index: 0,
					inputBox: [
						[121, 93],
						[163, 93],
						[163, 103],
						[121, 103]
					]
				},
				{
					value: '10',
					confidence: 0.649,
					source: 'visual',
					index: 1,
					inputBox: [
						[121, 93],
						[163, 93],
						[163, 103],
						[121, 103]
					]
				}
			],
			expiryMonth: [
				{
					value: '10',
					confidence: 0.649,
					source: 'visual',
					index: 0,
					inputBox: [
						[121, 93],
						[163, 93],
						[163, 103],
						[121, 103]
					]
				},
				{
					value: '10',
					confidence: 0.649,
					source: 'visual',
					index: 1,
					inputBox: [
						[121, 93],
						[163, 93],
						[163, 103],
						[121, 103]
					]
				}
			],
			expiryYear: [
				{
					value: '2025',
					confidence: 0.649,
					source: 'visual',
					index: 0,
					inputBox: [
						[121, 93],
						[163, 93],
						[163, 103],
						[121, 103]
					]
				},
				{
					value: '2025',
					confidence: 0.649,
					source: 'visual',
					index: 1,
					inputBox: [
						[121, 93],
						[163, 93],
						[163, 103],
						[121, 103]
					]
				}
			],
			face: [
				{
					value: '',
					confidence: 1,
					index: 0,
					inputBox: [
						[10, 42],
						[104, 42],
						[104, 136],
						[10, 136]
					]
				},
				{
					value: '',
					confidence: 1,
					index: 1,
					inputBox: [
						[10, 42],
						[104, 42],
						[104, 136],
						[10, 136]
					]
				}
			],
			firstName: [
				{
					value: 'FLORIDA',
					confidence: 0.387,
					source: 'visual',
					index: 0,
					inputBox: [
						[103, 58],
						[137, 58],
						[137, 68],
						[103, 68]
					]
				},
				{
					value: 'FLORIDA',
					confidence: 0.387,
					source: 'visual',
					index: 1,
					inputBox: [
						[103, 58],
						[137, 58],
						[137, 68],
						[103, 68]
					]
				}
			],
			fullName: [
				{
					value: 'FLORIDA SAMPLE DRIVER',
					confidence: 0.387,
					source: 'visual',
					index: 0,
					inputBox: [
						[100, 53],
						[100, 68],
						[173, 70],
						[173, 55]
					]
				},
				{
					value: 'FLORIDA SAMPLE DRIVER',
					confidence: 0.387,
					source: 'visual',
					index: 1,
					inputBox: [
						[100, 53],
						[100, 68],
						[173, 70],
						[173, 55]
					]
				}
			],
			internalId: [
				{
					value: '1637',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: '1637',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			issued: [
				{
					value: '2017-08-21',
					confidence: 0.976,
					source: 'visual',
					index: 0,
					inputBox: [
						[120, 126],
						[120, 136],
						[162, 136],
						[162, 126]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				},
				{
					value: '2017-08-21',
					confidence: 0.976,
					source: 'visual',
					index: 1,
					inputBox: [
						[120, 126],
						[120, 136],
						[162, 136],
						[162, 126]
					],
					outputBox: [
						[0, 0],
						[0, 0],
						[0, 0],
						[0, 0]
					]
				}
			],
			issuedDay: [
				{
					value: '21',
					confidence: 0.976,
					source: 'visual',
					index: 0,
					inputBox: [
						[131, 126],
						[142, 126],
						[142, 136],
						[131, 136]
					]
				},
				{
					value: '21',
					confidence: 0.976,
					source: 'visual',
					index: 1,
					inputBox: [
						[131, 126],
						[142, 126],
						[142, 136],
						[131, 136]
					]
				}
			],
			issuedMonth: [
				{
					value: '8',
					confidence: 0.769,
					source: 'visual',
					index: 0,
					inputBox: [
						[120, 126],
						[131, 126],
						[131, 136],
						[120, 136]
					]
				},
				{
					value: '8',
					confidence: 0.769,
					source: 'visual',
					index: 1,
					inputBox: [
						[120, 126],
						[131, 126],
						[131, 136],
						[120, 136]
					]
				}
			],
			issuedYear: [
				{
					value: '2017',
					confidence: 0.98,
					source: 'visual',
					index: 0,
					inputBox: [
						[143, 126],
						[162, 126],
						[162, 136],
						[143, 136]
					]
				},
				{
					value: '2017',
					confidence: 0.98,
					source: 'visual',
					index: 1,
					inputBox: [
						[143, 126],
						[162, 126],
						[162, 136],
						[143, 136]
					]
				}
			],
			lastName: [
				{
					value: 'DRIVER',
					confidence: 0.653,
					source: 'visual',
					index: 0,
					inputBox: [
						[100, 54],
						[132, 54],
						[132, 65],
						[100, 65]
					]
				},
				{
					value: 'DRIVER',
					confidence: 0.653,
					source: 'visual',
					index: 1,
					inputBox: [
						[100, 54],
						[132, 54],
						[132, 65],
						[100, 65]
					]
				}
			],
			middleName: [
				{
					value: 'SAMPLE',
					confidence: 0.977,
					source: 'visual',
					index: 0,
					inputBox: [
						[138, 58],
						[173, 58],
						[173, 69],
						[138, 69]
					]
				},
				{
					value: 'SAMPLE',
					confidence: 0.977,
					source: 'visual',
					index: 1,
					inputBox: [
						[138, 58],
						[173, 58],
						[173, 69],
						[138, 69]
					]
				}
			],
			nationalityFull: [
				{
					value: 'United States',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'United States',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			nationalityIso2: [
				{
					value: 'US',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'US',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			nationalityIso3: [
				{
					value: 'USA',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'USA',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			postcode: [
				{
					value: '32399',
					confidence: 0.764,
					source: 'visual',
					index: 0,
					inputBox: [
						[176, 74],
						[179, 74],
						[179, 84],
						[176, 84]
					]
				},
				{
					value: '32399',
					confidence: 0.764,
					source: 'visual',
					index: 1,
					inputBox: [
						[176, 74],
						[179, 74],
						[179, 84],
						[176, 84]
					]
				}
			],
			stateFull: [
				{
					value: 'Florida',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'Florida',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			stateShort: [
				{
					value: 'FL',
					confidence: 1,
					source: 'visual',
					index: 0
				},
				{
					value: 'FL',
					confidence: 1,
					source: 'visual',
					index: 1
				}
			],
			vehicleClass: [
				{
					value: 'E',
					confidence: 0.767,
					source: 'visual',
					index: 0,
					inputBox: [
						[179, 35],
						[179, 35],
						[179, 43],
						[179, 43]
					]
				},
				{
					value: 'E',
					confidence: 0.767,
					source: 'visual',
					index: 1,
					inputBox: [
						[179, 35],
						[179, 35],
						[179, 43],
						[179, 43]
					]
				}
			]
		}, //Required Field
		documentFront: '1726133520485-Michigan-drivers-license-example.jpg', //Required Field
		documentBack: '1726133520485-Michigan-drivers-license-example.jpg', //Required Field,
		verifiedDocumentNumber: '1233242'
	};
	const payment = {
		name: 'X Bank',
		accountNumber: '4242424242424242'
	};
	const driver = {
		fullName: 'John Richard',
		phone: '1635625488',
		email: 'driver@cannabis.com',
		password: 'Password@321',
		role: ['driver'],
		performingRole: 'driver',
		address: {
			streetNumber: 100,
			state: 'Michigan',
			apartment: '10/A',
			google: {
				latitude: 37.7749,
				longitude: -122.4194,
				latitudeDelta: 0.01,
				longitudeDelta: 0.01
			}
		},
		balance: 100,
		driverStatus: 'active',
		status: 'active',
		lastLoginTime: new Date()
	};

	const driverRegisterData = {
		payment: {
			name: 'X Bank',
			accountNumber: '4242424242424242'
		}, //Optional Field
		dob: '2000-06-06T04:51:19.000+00:00',
		drivingLicenseNumber: '4242424242424242', //Required Field
		licensePlateNumber: '4242424242424242', //Required Field
		proofOfInsurance: '1726133520485-Michigan-drivers-license-example.jpg', //Required Field
		proofOfVehicle: '1726133520485-Michigan-drivers-license-example.jpg', //Required Field,
		backgroundCheckAuthorization: '1726133520485-Michigan-drivers-license-example.jpg', //Required Field,
		governmentIssuedLicenseId: '1726133520485-Michigan-drivers-license-example.jpg' //Required Field
	};

	// Vendor user start
	//cannabis insert
	const vendorInsert = await new UserModel(vendor).save();
	cannabisAndVendor.vendorId = vendorInsert._id;
	await new CannabisVendorModel(cannabisAndVendor).save();
	//brand insert
	const brandInsert = await new UserModel(brand).save();
	brandAndVendor.vendorId = brandInsert._id;
	await new BrandsVendorModel(brandAndVendor).save();
	//accessories insert
	const accessoriesInsert = await new UserModel(accessories).save();
	accessoriesAndVendor.vendorId = accessoriesInsert._id;
	await new AccessoriesVendorModel(accessoriesAndVendor).save();
	//smoke insert
	// const smokeInsert = await new UserModel(smoke).save();
	// smokeAndVendor.vendorId = smokeInsert._id;
	// await new SmokeVendorModel(smokeAndVendor).save();
	//seed insert
	const seedInsert = await new UserModel(seed).save();
	seedAndVendor.vendorId = seedInsert._id;
	await new SeedVendorModel(seedAndVendor).save();

	// Vendor user end
	//admin start
	const adminID = await new UserModel(admin).save();
	const aeroPayAdminCredential = {
		apiKey: process.env.AEROPAY_ADMIN_API_KEY,
		apiSecret: process.env.AEROPAY_ADMIN_API_SECRET,
		type: 'admin',
		user: adminID?.id,
		merchantId: process.env.AEROPAY_ADMIN_MERCHANT_ID
	};
	await AeroPayMerchantAccountSettingModel(aeroPayAdminCredential).save();
	//admin end
	//customer start
	const customerInsert = await new UserModel(customer).save();
	payment.userId = customerInsert._id;
	const paymentId = await new PaymentMethodModel(payment).save();
	customerRegisterData.customer = customerInsert._id;
	customerRegisterData.payment = paymentId._id;
	await new CustomerModel(customerRegisterData).save();
	//customer end
	//driver start
	const driverInsert = await new UserModel(driver).save();
	payment.userId = driverInsert._id;
	const driverPaymentId = await new PaymentMethodModel(payment).save();
	driverRegisterData.driver = driverInsert._id;
	driverRegisterData.payment = driverPaymentId._id;
	await new DriverModel(driverRegisterData).save();
	//driver close
	// await new UserModel(driver).save();
	for (let i = 1; i <= 25; i++) {
		let profile = randomProfile.profile();

		customer.fullName = profile.fullName;
		customer.email = `customer${i}@cannabis.com`;
		customer.phone = `12324354${i}`;
		const customerInsert = await new UserModel(customer).save();
		payment.userId = customerInsert._id;
		const paymentId = await new PaymentMethodModel(payment).save();
		customerRegisterData.customer = customerInsert._id;
		customerRegisterData.payment = paymentId._id;
		customerRegisterData.verifiedDocumentNumber = nanoid(8);
		await new CustomerModel(customerRegisterData).save();
		//cannabis vendor Insert
		profile = randomProfile.profile();
		vendor.fullName = profile.fullName;
		vendor.businessName = `${profile.fullName} Pharma`;
		vendor.phone = `12678354${i}`;
		vendor.email = `vendor${i}@cannabis.com`;
		const vendorInsert = await new UserModel(vendor).save();
		cannabisAndVendor.vendorId = vendorInsert._id;
		await new CannabisVendorModel(cannabisAndVendor).save();
		//brand vendor Insert
		profile = randomProfile.profile();
		brand.fullName = profile.fullName;
		brand.businessName = `${profile.fullName} Brand`;
		brand.email = `brand${i}@cannabis.com`;
		brand.phone = `12667754${i}`;
		const brandInsert = await new UserModel(brand).save();
		brandAndVendor.vendorId = brandInsert._id;
		await new BrandsVendorModel(brandAndVendor).save();
		//accessories vendor Insert
		profile = randomProfile.profile();
		accessories.fullName = profile.fullName;
		accessories.businessName = `${profile.fullName} Shop`;
		accessories.email = `accessories${i}@cannabis.com`;
		accessories.phone = `12267681${i}`;
		const accessoriesInsert = await new UserModel(accessories).save();
		accessoriesAndVendor.vendorId = accessoriesInsert._id;
		await new AccessoriesVendorModel(accessoriesAndVendor).save();
		//smoke vendor Insert
		// profile = randomProfile.profile();
		// smoke.fullName = profile.fullName;
		// smokeAndVendor.businessName = `${profile.fullName} Shop`;
		// smoke.email = `smoke${i}@cannabis.com`;
		// const smokeInsert = await new UserModel(smoke).save();
		// smokeAndVendor.vendorId = smokeInsert._id;
		// await new SmokeVendorModel(smokeAndVendor).save();
		//seed vendor Insert
		profile = randomProfile.profile();
		seed.fullName = profile.fullName;
		seed.businessName = `${profile.fullName} Pharma`;
		seed.email = `seed${i}@cannabis.com`;
		seed.phone = `152782641${i}`;
		const seedInsert = await new UserModel(seed).save();
		seedAndVendor.vendorId = seedInsert._id;
		await new SeedVendorModel(seedAndVendor).save();
		//driver start
		profile = randomProfile.profile();
		driver.fullName = profile.fullName;
		driver.email = `driver${i}@cannabis.com`;
		driver.phone = `116792671${i}`;
		const driverInsert = await new UserModel(driver).save();
		payment.userId = driverInsert._id;
		const driverPaymentId = await new PaymentMethodModel(payment).save();
		driverRegisterData.driver = driverInsert._id;
		driverRegisterData.payment = driverPaymentId._id;
		await new DriverModel(driverRegisterData).save();
		//driver close
	}

	console.log('Vendor,Admin and Customer created successfully');

	// Close the database connection
	await mongoose.disconnect();
}

// Execute the admin seeder
seedUser()
	.then(() => {
		console.log('Vendor,Admin and Customer seeding completed');
		process.exit(0);
	})
	.catch((err) => {
		console.error('Error seeding', err);
		process.exit(1);
	});
