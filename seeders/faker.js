import { faker } from '@faker-js/faker';

// Define some categories for cannabis products
const subCategory = ['Cannabis Flower'];

// Function to generate a random cannabis product
function generateCannabisProduct() {
	// const subCategory = faker.helpers.arrayElement(categories);

	// const productData = {
	// 	vendorId: vendor._id,
	// 	name: 'Edibles Topical',
	// 	description: 'Essence Lash Princess',
	// 	price: 64,
	// 	sku: '123123423',
	// 	isPickUpPossible: true,
	// 	isMedicalOnly: true,
	// 	quickDeliveryProduct: true,
	// 	thumbImage: url,
	// 	images: [url]
	// };
	return {
		name: faker.word.noun({ length: { min: 10, max: 15 }, strategy: 'Cannabis Flower' }),
		subCategory: 'Cannabis',
		category: 'Cannabis Flower',
		price: faker.commerce.price({ min: 100, max: 200, dec: 0 }),
		quantity: faker.commerce.price({ min: 100, max: 200, dec: 0 }),
		description: faker.lorem.paragraph(),
		thc: faker.number.int({ min: 10, max: 30, precision: 0.1 }),
		sku: faker.random.numeric(8),
		isPickUpPossible: faker.datatype.boolean(0.75),
		isMedicalOnly: faker.datatype.boolean(0.75),
		quickDeliveryProduct: faker.datatype.boolean(0.75),
		thumbImage: faker.image.imageUrl(1234, 2345, 'Cannabis Flower', true),
		images: [faker.image.imageUrl(1234, 2345, 'Cannabis Flower', true)]
	};
}

// Generate a list of cannabis products
function generateCannabisProducts(count = 5) {
	return Array.from({ length: count }, generateCannabisProduct);
}

// Generate and display 10 cannabis products
const cannabisProducts = generateCannabisProducts(5);
console.log(cannabisProducts);
