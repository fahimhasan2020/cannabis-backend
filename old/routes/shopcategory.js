import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	addCategory,
	deleteCategory,
	getActiveCategory,
	getCategory,
	shopCategoryDetails,
	updateCategory
} from '../controllers/ShopCategoryController.js';
const shopCategoryRouter = express.Router();

shopCategoryRouter.post('/add-category', authenticate([allowedRoles.Admin]), addCategory);
shopCategoryRouter.put('/update-category/:id', authenticate([allowedRoles.Admin]), updateCategory);

shopCategoryRouter.delete('/delete-category/:id', authenticate([allowedRoles.Admin]), deleteCategory);
shopCategoryRouter.get('/category-list', authenticate([allowedRoles.Admin]), getCategory);

shopCategoryRouter.get('/details/:id', authenticate([allowedRoles.Admin]), shopCategoryDetails);
//public Route API
shopCategoryRouter.get('/active-shop-category-list', getActiveCategory);
export { shopCategoryRouter };
