import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { adCreate, getAdvertiseByVendor, updateAd } from '../controllers/Advertising.js';
const advertisingRouter = express.Router();

advertisingRouter.post('/create-advertising', authenticate([allowedRoles.Cannabis]), adCreate);
advertisingRouter.put('/update-advertising/:id', authenticate([allowedRoles.Cannabis]), updateAd);
advertisingRouter.get('/advertising-list-by-vendor', authenticate([allowedRoles.Cannabis]), getAdvertiseByVendor);
// advertisingRouter.get('/advertising-package-by-id/:id', getPackageById);
// advertisingRouter.delete('/delete-advertising-package/:id', deletePackage);
export { advertisingRouter };
