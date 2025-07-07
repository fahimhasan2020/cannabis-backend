import express from 'express';
import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	getAllOrders,
	orderDetails,
	orderDetailsforAdmin,
	orderHistory,
	orderPlacement,
	vendorWiseOrderList,
	updateOrderStatus,
	cancelOrderStatus,
	capturePayment,
	swapProduct,
	removeOrderProduct,
	verifyCustomerIdByDriver,
	CustomerSignatureUploadByDriver
} from '../controllers/OrderController.js';

const orderRouter = express.Router();

//new
orderRouter.post('/order-place', authenticate([allowedRoles.Customer]), orderPlacement);
orderRouter.post('/cancel-order/:id', authenticate([allowedRoles.Customer]), cancelOrderStatus);
orderRouter.get('/order-history', authenticate([allowedRoles.Customer]), orderHistory);
orderRouter.get(
	'/order-details/:id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand, allowedRoles.Customer]),
	orderDetails
);
orderRouter.get('/order-detail-for-admin/:id', authenticate([allowedRoles.Admin]), orderDetailsforAdmin);
orderRouter.get('/all-order-list', authenticate([allowedRoles.Admin]), getAllOrders);
orderRouter.get(
	'/store-wise-order-list',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand]),
	vendorWiseOrderList
);
orderRouter.put(
	'/update-order-status/:id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand]),
	updateOrderStatus
);
orderRouter.post('/verify-customer-id-by-driver/:id', authenticate([allowedRoles.Driver]), verifyCustomerIdByDriver);
orderRouter.post('/accept-pre-auth-payment/:id', authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories]), capturePayment);
orderRouter.put('/swap-product', authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories]), swapProduct);
orderRouter.delete(
	'/remove-product-from-order',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories]),
	removeOrderProduct
);
orderRouter.post('/customer-signature-upload/:id', authenticate([allowedRoles.Driver]), CustomerSignatureUploadByDriver);
// orderRouter.post('/send-notification', sendNotification);
export { orderRouter };
