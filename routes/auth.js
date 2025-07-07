import express from 'express';
import * as AuthController from '../controllers/AuthController.js';
import multer from 'multer';
import { accessToken, authenticate, authenticateForApprovedUser, authenticateForEmailVerifyAndDocument } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { idVerifier } from '../middleware/idVerifier.js';
const authRouter = express.Router();
const upload = multer({ dest: 'uploads/' });

//new
authRouter.post('/register', AuthController.register);
authRouter.post('/vendor-register', AuthController.vendorRegister);
authRouter.get('/verify-token/:token', AuthController.verifyToken);
authRouter.post('/verify-otp', accessToken, AuthController.verifyOtp);
// authRouter.post('/cannabis-register', authenticateForEmailVerifyAndDocument([allowedRoles.Cannabis]), AuthController.cannabisPortalRegister);
// authRouter.post('/accessories-register', authenticateForEmailVerifyAndDocument([allowedRoles.Accessories]), AuthController.accessoriesPortalRegister);
// authRouter.post('/smoke-register', authenticateForEmailVerifyAndDocument([allowedRoles.Smoke]), AuthController.smokePortalRegister);
// authRouter.post('/seed-register', authenticateForEmailVerifyAndDocument([allowedRoles.Seed]), AuthController.seedPortalRegister);

authRouter.post('/login', AuthController.login);
authRouter.post(
	'/logout',
	authenticate([
		allowedRoles.Admin,
		allowedRoles.Cannabis,
		allowedRoles.Accessories,
		allowedRoles.Seed,
		allowedRoles.Brand,
		allowedRoles.Driver,
		allowedRoles.Vendor,
		allowedRoles.Customer,
		allowedRoles.Smoke
	]),
	AuthController.logout
);
authRouter.post('/forgot-password', AuthController.forgotPassword);
authRouter.post(
	'/reset-password',
	authenticateForEmailVerifyAndDocument([
		allowedRoles.Customer,
		allowedRoles.Cannabis,
		allowedRoles.Seed,
		allowedRoles.Accessories,
		allowedRoles.Brand,
		allowedRoles.Driver
	]),
	AuthController.resetPassword
);
authRouter.post(
	'/update-step',
	authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand]),
	AuthController.stepManage
);
authRouter.post(
	'/update-terms-and-condition',
	authenticateForApprovedUser([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Brand]),
	AuthController.termsAndCondition
);
authRouter.post(
	'/change-password',
	authenticateForEmailVerifyAndDocument([
		allowedRoles.Customer,
		allowedRoles.Cannabis,
		allowedRoles.Brand,
		allowedRoles.Accessories,
		allowedRoles.Seed,
		allowedRoles.Driver
	]),
	AuthController.changePassword
);
authRouter.post('/resend-otp', accessToken, AuthController.resendOtp);
authRouter.post('/resend-link', AuthController.resendLink);
// authRouter.post('/brand-register', authenticateForEmailVerifyAndDocument([allowedRoles.Brand]), AuthController.brandPortalRegister);
authRouter.post(
	'/customer-register',
	[authenticateForEmailVerifyAndDocument([allowedRoles.Customer]), idVerifier()],
	// [authenticateForEmailVerifyAndDocument([allowedRoles.Customer])],
	AuthController.customerRegister
);
authRouter.post('/driver-register', authenticateForEmailVerifyAndDocument([allowedRoles.Driver]), AuthController.driverRegister);
authRouter.post('/demo-otp-send', [authenticate([allowedRoles.Customer])], AuthController.demoOtpSend);
export { authRouter };
