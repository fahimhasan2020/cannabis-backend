import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { addPaymentMethod, deletePaymnetMethod, getPaymentMethod, updatePaymentMethod } from '../controllers/PaymentMethodController.js';
const paymentMethodRouter = express.Router();

paymentMethodRouter.post('/add-payment-method', authenticate([allowedRoles.Driver]), addPaymentMethod);
paymentMethodRouter.put('/update-payment-method/:id', authenticate([allowedRoles.Driver]), updatePaymentMethod);

paymentMethodRouter.delete('/delete-payment-method/:id', authenticate([allowedRoles.Driver]), deletePaymnetMethod);
paymentMethodRouter.get('/payment-method-list', authenticate([allowedRoles.Driver]), getPaymentMethod);

export { paymentMethodRouter };
