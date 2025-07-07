import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { addFeature, deleteFeature, getActiveFeature, getFeature, updateFeature } from '../controllers/PermissionController.js';
const permissionRouter = express.Router();

permissionRouter.post('/add-feature', authenticate([allowedRoles.Admin]), addFeature);
permissionRouter.put('/update-feature/:id', authenticate([allowedRoles.Admin]), updateFeature);
permissionRouter.get('/active-feature-list', authenticate([allowedRoles.Vendor]), getActiveFeature);
permissionRouter.get('/feature-list', authenticate([allowedRoles.Admin]), getFeature);
permissionRouter.delete('/delete-feature/:id', authenticate([allowedRoles.Admin]), deleteFeature);
export { permissionRouter };
