import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { createCoupon, getCoupons, getCouponById, updateCoupon, deleteCoupon } from '../controllers/CouponController.js';
const couponRouter = express.Router();

couponRouter.post('/create', authenticate([allowedRoles.Admin]), createCoupon);
couponRouter.get('/', authenticate([allowedRoles.Admin]), getCoupons);  
couponRouter.get('/:id', authenticate([allowedRoles.Admin]), getCouponById);
couponRouter.put('/:id', authenticate([allowedRoles.Admin]), updateCoupon);
couponRouter.delete('/:id', authenticate([allowedRoles.Admin]), deleteCoupon);
export { couponRouter };