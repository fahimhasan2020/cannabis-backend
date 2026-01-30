import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { withdrawDetails, withdrawHistory, withdrawRequest, withdrawRequestListforDriver } from '../controllers/WithdrawController.js';
const withdrawRouter = express.Router();

withdrawRouter.post('/withdraw-request', authenticate([allowedRoles.Driver]), withdrawRequest);
withdrawRouter.get('/withdraw-history', authenticate([allowedRoles.Driver]), withdrawHistory);
withdrawRouter.get('/withdraw-request-list-for-driver', authenticate([allowedRoles.Admin]), withdrawRequestListforDriver);
withdrawRouter.get('/withdraw-details/:id', authenticate([allowedRoles.Admin]), withdrawDetails);

export { withdrawRouter };
