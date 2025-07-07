import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { addPackage, deletePackage, getPackageById, getPackages, updatePackage } from '../controllers/AdvertisingPackage.js';
const advertisingPackageRouter = express.Router();

advertisingPackageRouter.post('/add-advertising-package', authenticate([allowedRoles.Admin]), addPackage);
advertisingPackageRouter.put('/update-advertising-package/:id', authenticate([allowedRoles.Admin]), updatePackage);
advertisingPackageRouter.get('/advertising-package-list', getPackages);
advertisingPackageRouter.get('/advertising-package-by-id/:id', getPackageById);
advertisingPackageRouter.delete('/delete-advertising-package/:id', deletePackage);
export { advertisingPackageRouter };
