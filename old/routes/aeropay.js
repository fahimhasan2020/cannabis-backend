import express from 'express';

import { authenticate, authenticateForApprovedUser } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';

import { getMerchant, setupAccount } from '../controllers/AeropayMerchantAccountSetting.js';
import {
	bankAggregatorCredential,
	confirmUser,
	createOrAssignUserAPI,
	getUserAccount,
	isVendorAccountExist,
	linkAccountFromAggregator,
	unVerifyUser
} from '../controllers/AeropayUserAccount.js';
const aeropayRouter = express.Router();
//new
aeropayRouter.post(
	'/setup-merchant-account',
	authenticateForApprovedUser([allowedRoles.Admin, allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories]),
	setupAccount
);
aeropayRouter.get(
	'/merchant-account',
	authenticateForApprovedUser([allowedRoles.Admin, allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories]),
	getMerchant
);
aeropayRouter.get('/user-account', authenticate([allowedRoles.Customer]), getUserAccount);
aeropayRouter.post('/create-or-user-account', authenticate([allowedRoles.Customer]), createOrAssignUserAPI);
aeropayRouter.get('/bank-aggregator-credential', authenticate([allowedRoles.Customer]), bankAggregatorCredential);
aeropayRouter.post('/link-account-from-aggregator', authenticate([allowedRoles.Customer]), linkAccountFromAggregator);
aeropayRouter.post('/confirm-user', authenticate([allowedRoles.Customer]), confirmUser);
aeropayRouter.delete('/unverify-user', authenticate([allowedRoles.Customer]), unVerifyUser);
aeropayRouter.get('/is-vendor-aeropay-account-exist/:id', authenticate([allowedRoles.Customer]), isVendorAccountExist);

export { aeropayRouter };
