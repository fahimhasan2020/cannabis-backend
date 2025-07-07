import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { addSetting, getSetting, updateSetting } from '../controllers/AdvertisingSetting.js';
const advertisingSetting = express.Router();

advertisingSetting.post('/add-advertising-setting', authenticate([allowedRoles.Cannabis]), addSetting);
advertisingSetting.put('/update-advertising-setting/:id', authenticate([allowedRoles.Cannabis]), updateSetting);
advertisingSetting.get('/get-advertising-setting', authenticate([allowedRoles.Cannabis]), getSetting);
// advertisingSetting.put('/update-advertising-package/:id', authenticate([allowedRoles.Admin]), updatePackage);
// advertisingSetting.get('/advertising-package-list', getPackages);
// advertisingSetting.get('/advertising-package-by-id/:id', getPackageById);
// advertisingSetting.delete('/delete-advertising-package/:id', deletePackage);
export { advertisingSetting };
