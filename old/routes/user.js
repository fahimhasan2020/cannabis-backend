import express from 'express';

import { authenticate, authenticateForApprovedUser, authenticateForEmailVerifyAndDocument } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	activeCannabisStoreList,
	addUser,
	addVendorUser,
	adminMe,
	brandEditProfile,
	cannabisEditProfile,
	vendorMe,
	changeDriverStatus,
	CustomerEditProfile,
	customerList,
	customerMe,
	accessoriesEditProfile,
	// CustomerUpdateProfile,
	DriverEditProfile,
	driverList,
	getAllDriverByVendor,
	updateCustomerStatus,
	updateDriverStatus,
	updateVendorStatus,
	userDetails,
	userEditProfile,
	vendorList,
	smokeEditProfile,
	seedEditProfile,
	driverMe,
	getVendorByShopCategoryLabel,
	activeAccessoriesStoreList,
	activeSeedStoreList,
	freelancerDriverList,
	addDriverFromStore,
	vendorUserEditProfile,
	storeDetails,
	driverDetails,
	getAvailableDriverByVendor,
	inHouseDriverProfileUpdateByVendor,
	driverEditProfileSecondStep,
	searchNearbyVendorsBySubCategory,
	deleteCustomer,
	deleteDriver
} from '../controllers/UserController.js';
import { idVerifier } from '../middleware/idVerifier.js';
const userRouter = express.Router();

userRouter.get('/driver-list', authenticate([allowedRoles.Admin]), driverList);
userRouter.post('/add-vendor-user', authenticate([allowedRoles.Admin]), addVendorUser);
userRouter.get('/get-all-driver-by-vendor', authenticate([allowedRoles.Vendor]), getAllDriverByVendor);
//new

userRouter.get(
	'/vendor/me',
	authenticateForApprovedUser([allowedRoles.Brand, allowedRoles.Cannabis, allowedRoles.Accessories, allowedRoles.Smoke, allowedRoles.Seed]),
	vendorMe
);
userRouter.get('/customer/me', authenticateForEmailVerifyAndDocument([allowedRoles.Customer]), customerMe);
userRouter.get('/driver/me', authenticateForEmailVerifyAndDocument([allowedRoles.Driver]), driverMe);

userRouter.get('/admin/me', authenticate([allowedRoles.Admin]), adminMe);
userRouter.get('/customer-list', authenticate([allowedRoles.Admin]), customerList);
userRouter.get('/vendor-list', authenticate([allowedRoles.Admin]), vendorList);
userRouter.get('/get-vendor-by-shop-category-label', authenticate([allowedRoles.Admin]), getVendorByShopCategoryLabel);

userRouter.put('/customer-update-status/:id', authenticate([allowedRoles.Admin]), updateCustomerStatus);
userRouter.put('/customer/edit-profile/:id', [authenticate([allowedRoles.Customer, allowedRoles.Admin]), idVerifier()], CustomerEditProfile);

userRouter.put('/vendor-update-status/:id', authenticate([allowedRoles.Admin]), updateVendorStatus);
userRouter.get('/user-details/:id', authenticate([allowedRoles.Admin]), userDetails);
userRouter.get('/store-details/:id', authenticate([allowedRoles.Customer]), storeDetails);

userRouter.put('/brand/edit-profile/:id', authenticate([allowedRoles.Brand, allowedRoles.Admin]), brandEditProfile);
userRouter.put('/accessories/edit-profile/:id', authenticate([allowedRoles.Accessories, allowedRoles.Admin]), accessoriesEditProfile);
userRouter.put('/smoke/edit-profile/:id', authenticate([allowedRoles.Smoke, allowedRoles.Admin]), smokeEditProfile);
userRouter.put('/seed/edit-profile/:id', authenticate([allowedRoles.Seed, allowedRoles.Admin]), seedEditProfile);
userRouter.put('/cannabis/edit-profile/:id', authenticate([allowedRoles.Cannabis, allowedRoles.Admin]), cannabisEditProfile);
userRouter.post('/active-cannabis-store-list', authenticate([allowedRoles.Customer]), activeCannabisStoreList);
userRouter.post('/active-accessories-store-list', authenticate([allowedRoles.Customer]), activeAccessoriesStoreList);
userRouter.post('/active-seed-store-list', authenticate([allowedRoles.Customer]), activeSeedStoreList);

userRouter.put('/driver-update-status/:id', authenticate([allowedRoles.Admin, allowedRoles.Accessories, allowedRoles.Cannabis]), updateDriverStatus);
userRouter.get('/driver-details/:id', authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]), driverDetails);
userRouter.put('/driver-update-status', authenticate([allowedRoles.Driver]), changeDriverStatus);

userRouter.put('/driver/edit-profile/:id', authenticate([allowedRoles.Driver, allowedRoles.Admin]), DriverEditProfile);
userRouter.put(
	'/edit-profile/:id',
	authenticate([allowedRoles.Driver, allowedRoles.Customer, allowedRoles.Cannabis, allowedRoles.Brand, allowedRoles.Admin]),
	userEditProfile
);
userRouter.put(
	'/vendor-edit-profile/:id',
	authenticate([allowedRoles.Driver, allowedRoles.Customer, allowedRoles.Cannabis, allowedRoles.Brand, allowedRoles.Admin]),
	vendorUserEditProfile
);
userRouter.get('/get-all-freelance-driver', authenticate([allowedRoles.Cannabis, allowedRoles.Accessories, allowedRoles.Seed]), freelancerDriverList);
userRouter.get('/get-all-employed-driver-by-vendor', authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]), getAllDriverByVendor);
userRouter.get(
	'/get-available-employed-driver-by-vendor',
	authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]),
	getAvailableDriverByVendor
);
userRouter.post('/add-user', authenticate([allowedRoles.Admin]), addUser);
userRouter.post('/add-driver-from-vendor', authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]), addDriverFromStore);
userRouter.put(
	'/edit-driver-from-vendor-first-step-data/:id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]),
	inHouseDriverProfileUpdateByVendor
);
userRouter.put(
	'/edit-driver-from-vendor-second-step-data/:id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]),
	driverEditProfileSecondStep
);
userRouter.get('/store-by-shop-sub-category', authenticate([allowedRoles.Customer]), searchNearbyVendorsBySubCategory);
userRouter.delete('/customer-delete', authenticate([allowedRoles.Customer]), deleteCustomer);
userRouter.delete('/driver-delete', authenticate([allowedRoles.Driver]), deleteDriver);
export { userRouter };
