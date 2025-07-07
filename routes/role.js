import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { addRole, deleteRoles, getRoleById, getRoles, updateRole } from '../controllers/RoleController.js';
const roleRouter = express.Router();

roleRouter.post('/add-role', authenticate([allowedRoles.Vendor]), addRole);
roleRouter.put('/update-role/:id', authenticate([allowedRoles.Vendor]), updateRole);
roleRouter.get('/role-list', authenticate([allowedRoles.Vendor]), getRoles);
roleRouter.get('/role-details/:id', authenticate([allowedRoles.Vendor]), getRoleById);
roleRouter.delete('/delete-role/:id', authenticate([allowedRoles.Vendor]), deleteRoles);
export { roleRouter };
