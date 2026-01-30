import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';

import { addTaxAndFees, deleteTaxAndFees, getAllStates, getAllTaxAndFees, getTaxAndFeesById, updateTaxAndFees } from '../controllers/TaxAndFees.js';
import { createFeeTier, deleteFeeTier, getAllFeeTiers, getFeeTierById, updateFeeTier } from '../controllers/feesController.js';
const taxAndFeesRouter = express.Router();
//new
taxAndFeesRouter.post('/add-tax-and-fees', authenticate([allowedRoles.Admin]), addTaxAndFees);
taxAndFeesRouter.put('/update-tax-and-fees/:id', authenticate([allowedRoles.Admin]), updateTaxAndFees);

taxAndFeesRouter.delete('/delete-tax-and-fees/:id', authenticate([allowedRoles.Admin]), deleteTaxAndFees);
taxAndFeesRouter.get('/tax-and-fees-list', authenticate([allowedRoles.Admin]), getAllTaxAndFees);
taxAndFeesRouter.get('/state-list', authenticate([allowedRoles.Admin]), getAllStates);
taxAndFeesRouter.get('/get-tax-and-fees/:id', authenticate([allowedRoles.Admin]), getTaxAndFeesById);
taxAndFeesRouter.get('/get-fees/:id', authenticate([allowedRoles.Admin]), getFeeTierById);
taxAndFeesRouter.post('/create-fees', authenticate([allowedRoles.Admin]), createFeeTier);
taxAndFeesRouter.get('/get-all-fees', authenticate([allowedRoles.Admin]), getAllFeeTiers);
taxAndFeesRouter.put('/update-fees/:id', authenticate([allowedRoles.Admin]), updateFeeTier);
taxAndFeesRouter.delete('/delete-fees/:id', authenticate([allowedRoles.Admin]), deleteFeeTier);

export { taxAndFeesRouter };
