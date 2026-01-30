import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import { addAddress, deleteAddress, getUserAddress, updateAddress } from '../controllers/AddressController.js';
const addressRouter = express.Router();

addressRouter.post('/add-address', authenticate([allowedRoles.Customer]), addAddress);
addressRouter.get('/get-address', authenticate([allowedRoles.Customer]), getUserAddress);
addressRouter.put('/update-address/:id', authenticate([allowedRoles.Customer]), updateAddress);
addressRouter.delete('/delete-address/:id', authenticate([allowedRoles.Customer]), deleteAddress);

export { addressRouter };
