import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	acceptOrCancelledOrderRequest,
	assignDriver,
	deliveredOrCancelOrder,
	deliveryDetails,
	deliveryHistory,
	getNewOrderByDriver,
	pickUpOrCancelOrderRequest
} from '../controllers/AssignDriverController.js';
const assignDriverRouter = express.Router();

//new
assignDriverRouter.post('/assign-driver', authenticate([allowedRoles.Cannabis, allowedRoles.Accessories]), assignDriver);
assignDriverRouter.get('/get-new-order-by-driver', authenticate([allowedRoles.Driver]), getNewOrderByDriver);
assignDriverRouter.put('/accept-or-cancelled-order-req/:assignId', authenticate([allowedRoles.Driver]), acceptOrCancelledOrderRequest);
assignDriverRouter.put('/pickup-or-cancelled-order-req/:assignId', authenticate([allowedRoles.Driver]), pickUpOrCancelOrderRequest);
assignDriverRouter.put('/deliver-or-cancelled-order/:assignId', authenticate([allowedRoles.Driver]), deliveredOrCancelOrder);
assignDriverRouter.get('/get-delivery-history', authenticate([allowedRoles.Driver]), deliveryHistory);
assignDriverRouter.get('/deliver-details/:assignId', authenticate([allowedRoles.Driver]), deliveryDetails);
export { assignDriverRouter };
