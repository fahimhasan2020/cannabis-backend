import express from 'express';

import { authenticate, authenticateForApprovedUser } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	adminSetupAccount,
	getAllMerchant,
	getMerchant,
	getRegisteredState,
	getVendorWiseMetrcAcc,
	updateMerchantAccount,
	vendorSetupAccount
} from '../controllers/MetrcMerchantAccountSetting.js';
import {
	getDroppzCategory,
	getFeesAndTaxes,
	getLicenseNumberList,
	getMetrcAndSystemCategoryWiseList,
	getMetrcProductList,
	getUnmappedMetrcCategories,
	updateFeesAndTaxes,
	updateLicenseNumber
} from '../controllers/CannabisProduct.js';

const metrcRouter = express.Router();
//new
metrcRouter.post('/setup-admin-merchant-account', authenticate([allowedRoles.Admin]), adminSetupAccount);
metrcRouter.post('/setup-vendor-merchant-account', authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Brand]), vendorSetupAccount);
metrcRouter.get('/merchant-accounts', authenticate([allowedRoles.Admin]), getAllMerchant);
metrcRouter.get('/merchant-account/:id', authenticate([allowedRoles.Admin]), getMerchant);
metrcRouter.get('/registered-state', authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Brand]), getRegisteredState);
metrcRouter.get('/store-wise-metrc-account', authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Brand]), getVendorWiseMetrcAcc);
metrcRouter.get('/store-wise-metrc-license-number', authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Brand]), getLicenseNumberList);
metrcRouter.put('/merchant-account/:id', authenticate([allowedRoles.Admin]), updateMerchantAccount);

metrcRouter.get('/system-and-metrc-category', authenticateForApprovedUser([allowedRoles.Cannabis]), getMetrcAndSystemCategoryWiseList);
metrcRouter.get('/temp-and-unmapped-category', authenticateForApprovedUser([allowedRoles.Cannabis]), getUnmappedMetrcCategories);
metrcRouter.put('/update-license-number', authenticateForApprovedUser([allowedRoles.Cannabis]), updateLicenseNumber);
metrcRouter.get('/get-metrc-product', authenticateForApprovedUser([allowedRoles.Cannabis]), getMetrcProductList);
metrcRouter.get('/get-droppz-category', authenticateForApprovedUser([allowedRoles.Cannabis]), getDroppzCategory);
metrcRouter.post('/update-fees-and-taxes', authenticateForApprovedUser([allowedRoles.Cannabis]), updateFeesAndTaxes);
metrcRouter.get('/get-fees-and-taxes', authenticateForApprovedUser([allowedRoles.Cannabis]), getFeesAndTaxes);

export { metrcRouter };
