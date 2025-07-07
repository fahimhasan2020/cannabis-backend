import express from 'express';

import { authenticateForApprovedUser } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';

import { getMerchant, setupAccount } from '../controllers/ShopifyMerchantAccountSetting.js';

const shopifyRouter = express.Router();
//new
shopifyRouter.post('/setup-merchant-account', authenticateForApprovedUser([allowedRoles.Seed, allowedRoles.Accessories]), setupAccount);
shopifyRouter.get('/merchant-account', authenticateForApprovedUser([allowedRoles.Seed, allowedRoles.Accessories]), getMerchant);

export { shopifyRouter };
