import express from 'express';
import * as ProductController from '../controllers/ProductController.js';
import * as CannabisProductController from '../controllers/CannabisProduct.js';
import * as AccessoriesProductController from '../controllers/AccessoriesProduct.js';
import * as SeedProductController from '../controllers/SeedProduct.js';
// import { configureMulter } from '../helpers/upload.js';

import { authenticate, authenticateForApprovedUser } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
const productRouter = express.Router();

// const excelUpload = configureMulter({
// 	destination: 'uploads/excel/',
// 	maxSize: 20 // 10MB
// });

//new API
// cannabis product start
productRouter.post('/add-cannabis-product-from-vendor', authenticate([allowedRoles.Cannabis]), CannabisProductController.addProduct);
productRouter.put('/update-cannabis-product-from-vendor/:id', authenticate([allowedRoles.Cannabis]), CannabisProductController.updateProduct);
productRouter.get('/get-cannabis-product-from-vendor', authenticate([allowedRoles.Cannabis]), CannabisProductController.getProductsForVendors);
productRouter.get('/get-temp-metrc-product-from-vendor', authenticate([allowedRoles.Cannabis]), CannabisProductController.getTempMetrcForVendors);
productRouter.delete(
	'/delete-cannabis-product/:id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Admin]),
	CannabisProductController.deleteProducts
);
productRouter.get('/cannabis-product-details/:id', authenticate([allowedRoles.Cannabis]), CannabisProductController.cannabisProductDetails);
productRouter.get('/cannabis-filter-wise-product-list', authenticate([allowedRoles.Customer]), CannabisProductController.cannabisFilterProducts);
productRouter.post('/add-cannabis-product-from-admin', authenticate([allowedRoles.Admin]), CannabisProductController.addCannabisProductfromAdmin);
productRouter.put(
	'/update-cannabis-product-from-admin/:id',
	authenticate([allowedRoles.Admin]),
	CannabisProductController.updateCannabisProductFromAdmin
);
// cannabis product end
//accessories product start
productRouter.post(
	'/add-accessories-product-from-vendor',
	authenticate([allowedRoles.Accessories, allowedRoles.Seed]),
	AccessoriesProductController.addProduct
);
productRouter.put(
	'/update-accessories-product-from-vendor/:id',
	authenticate([allowedRoles.Accessories, allowedRoles.Seed]),
	AccessoriesProductController.updateProduct
);
productRouter.get(
	'/get-accessories-product-from-vendor',
	authenticate([allowedRoles.Accessories, allowedRoles.Seed]),
	AccessoriesProductController.getProductsForVendors
);
productRouter.delete(
	'/delete-accessories-product/:id',
	authenticate([allowedRoles.Accessories, allowedRoles.Seed, allowedRoles.Admin]),
	AccessoriesProductController.deleteProducts
);
productRouter.get(
	'/accessories-product-details/:id',
	authenticate([allowedRoles.Accessories, allowedRoles.Seed]),
	AccessoriesProductController.accessoriesProductDetails
);
productRouter.get(
	'/accessories-filter-wise-product-list',
	authenticate([allowedRoles.Customer]),
	AccessoriesProductController.accessoriesFilterProducts
);
productRouter.post(
	'/add-accessories-product-from-admin',
	authenticate([allowedRoles.Admin]),
	AccessoriesProductController.addAccessoriesProductfromAdmin
);
productRouter.put(
	'/update-accessories-product-from-admin/:id',
	authenticate([allowedRoles.Admin]),
	AccessoriesProductController.updateAccessoriesProductFromAdmin
);
//accessories product end

//seed product start
productRouter.post('/add-seed-product-from-vendor', authenticate([allowedRoles.Seed, allowedRoles.Accessories]), SeedProductController.addProduct);
productRouter.put(
	'/update-seed-product-from-vendor/:id',
	authenticate([allowedRoles.Seed, allowedRoles.Accessories]),
	SeedProductController.updateProduct
);
productRouter.get(
	'/get-seed-product-from-vendor',
	authenticate([allowedRoles.Seed, allowedRoles.Accessories]),
	SeedProductController.getProductsForVendors
);
productRouter.delete(
	'/delete-seed-product/:id',
	authenticate([allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Admin]),
	SeedProductController.deleteProducts
);
productRouter.get('/seed-product-details/:id', authenticate([allowedRoles.Seed, allowedRoles.Accessories]), SeedProductController.seedProductDetails);
productRouter.get('/seed-filter-wise-product-list', authenticate([allowedRoles.Customer]), SeedProductController.seedFilterProducts);
productRouter.get('/store-wise-product-list', authenticate([allowedRoles.Customer, allowedRoles.Admin]), ProductController.storeWiseProduct);
productRouter.post('/add-seed-product-from-admin', authenticate([allowedRoles.Admin]), SeedProductController.addSeedProductfromAdmin);
//seed product start
productRouter.post('/metrc-bulk-upload', authenticateForApprovedUser([allowedRoles.Cannabis]), CannabisProductController.metrcBulkUploadData);
productRouter.get('/product-details/:id', authenticate([allowedRoles.Customer, allowedRoles.Admin]), ProductController.productDetails);
productRouter.put('/update-seed-product-from-admin/:id', authenticate([allowedRoles.Admin]), SeedProductController.updateSeedProductFromAdmin);
productRouter.post(
	'/store-price-wise-product-list',
	authenticate([allowedRoles.Cannabis, allowedRoles.Accessories, allowedRoles.Seed]),
	ProductController.storeWiseProductWithPrice
);
productRouter.post('/save-product', authenticate([allowedRoles.Customer]), ProductController.saveProduct);

productRouter.get('/save-product-list', authenticate([allowedRoles.Customer]), ProductController.saveProductList);

productRouter.delete('/save-delete-product/:id', authenticate([allowedRoles.Customer]), ProductController.deleteSaveProduct);

//old

productRouter.put('/update-product-from-admin/:id', authenticate([allowedRoles.Admin]), ProductController.updateProductFromAdmin);
productRouter.get(
	'/product-list',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand]),
	ProductController.getProductsForVendors
);

productRouter.delete(
	'/delete-product/:id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand, allowedRoles.Admin]),
	ProductController.deleteProducts
);

productRouter.get('/store-wise-product-filter-list', authenticate([allowedRoles.Customer]), ProductController.storeWiseProductFilterWise);

productRouter.get('/all-product-list', authenticate([allowedRoles.Admin]), ProductController.allProductList);
productRouter.get('/category-wise-store-product-list', authenticate([allowedRoles.Customer]), ProductController.getCategoriesWithProductsStore);
productRouter.get('/view-all-product-list-by-distance', authenticate([allowedRoles.Customer]), ProductController.getNearbyProducts);
productRouter.get(
	'/view-all-product-list-by-store-and-category',
	authenticate([allowedRoles.Customer]),
	ProductController.getStoreProductsByCategory
);
productRouter.get('/search-all-product-by-nearby-store', authenticate([allowedRoles.Customer]), ProductController.searchNearbyStoreProducts);
productRouter.get(
	'/multiple-category-filter-products-for-store',
	authenticate([allowedRoles.Customer]),
	ProductController.multipleCategoryfilterProductsforStores
);
productRouter.post(
	'/store-merge-categories',
	authenticateForApprovedUser([allowedRoles.Cannabis]),
	CannabisProductController.storeTaxAndCategoryMappings
);

//public API route
productRouter.get('/filter-wise-product-list', authenticate([allowedRoles.Customer]), ProductController.getProductFilterWise);
productRouter.get('/shop-category-and-category-wise-product-list', ProductController.getShopCategoryAndCategoryWiseProduct);
productRouter.get('/shop-category-wise-product-list', ProductController.getShopCategoryWiseProduct);
productRouter.get('/import-product', authenticate([allowedRoles.Cannabis]), CannabisProductController.productImport);
productRouter.post(
	'/update-cannabis-product-price-only-for-client-urgent-req',
	authenticate([allowedRoles.Admin]),
	CannabisProductController.updatePrice
);
productRouter.get('/vendor-search-by-distance', authenticate([allowedRoles.Customer]), ProductController.getVendorSearchByDistance);

productRouter.post('/store-metrc-temp-product', authenticate([allowedRoles.Cannabis]), CannabisProductController.storeProductAPI);
productRouter.get('/brand/list', authenticate([allowedRoles.Customer, allowedRoles.Cannabis]), ProductController.getBrandList);
// productRouter.post('/upload-dummy-products', excelUpload.single('file'), ProductController.uploadDummyProducts);
// productRouter.post('/upload-dummy-brand-name', excelUpload.single('file'), ProductController.updateDummyBrands);
export { productRouter };
