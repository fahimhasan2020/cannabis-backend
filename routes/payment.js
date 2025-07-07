import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';

import { transactionDetails, transactionHistory, transactionHistoryVendorWise } from '../controllers/PaymentProcessing.js';
const paymentProcess = express.Router();
//new
paymentProcess.get(
	'/vendor-wise-transaction-history',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories]),
	transactionHistoryVendorWise
);
paymentProcess.get('/transaction-history', authenticate([allowedRoles.Admin]), transactionHistory);
paymentProcess.get('/details/:id', authenticate([allowedRoles.Admin]), transactionDetails);

export { paymentProcess };
