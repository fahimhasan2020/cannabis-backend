import express from 'express';

import { authenticate, authenticateForApprovedUser } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { getSiteSetting, getSiteSettingforStore, updateSiteSetting, updateStoreSiteSetting } from '../controllers/SiteSettingController.js';
const siteSettingRouter = express.Router();
//new
siteSettingRouter.put('/update-website-site-setting', authenticate([allowedRoles.Admin]), updateSiteSetting);
siteSettingRouter.put(
	'/update-store-site-setting',
	authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Accessories, allowedRoles.Seed, allowedRoles.Brand]),
	updateStoreSiteSetting
);

// siteSettingRouter.delete('/delete-category/:id', authenticate([allowedRoles.Admin]), deleteCategory);
siteSettingRouter.get('/get-site-setting', getSiteSetting);
siteSettingRouter.get(
	'/get-site-setting-for-store',
	authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Accessories, allowedRoles.Seed]),
	getSiteSettingforStore
);

// //public Route API
// siteSettingRouter.get('/active-category-list', getActiveCategory);
export { siteSettingRouter };
