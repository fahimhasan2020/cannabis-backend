import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	addCategory,
	deleteCategory,
	getAllCategory,
	updateCategory,
	getActiveCategoryByShopCategoryLabel,
	getActiveCategory,
	shopSubCategoryDetails
} from '../controllers/ShopSubCategoryController.js';
const shopSubCategoryRouter = express.Router();

shopSubCategoryRouter.post('/add-category', authenticate([allowedRoles.Admin]), addCategory);
shopSubCategoryRouter.put('/update-category/:id', authenticate([allowedRoles.Admin]), updateCategory);

shopSubCategoryRouter.delete('/delete-category/:id', authenticate([allowedRoles.Admin]), deleteCategory);
shopSubCategoryRouter.get('/category-list', authenticate([allowedRoles.Admin]), getAllCategory);
shopSubCategoryRouter.get('/active-category-by-shop-category-label', getActiveCategoryByShopCategoryLabel);

shopSubCategoryRouter.get('/details/:id', authenticate([allowedRoles.Admin]), shopSubCategoryDetails);
shopSubCategoryRouter.get('/active-category-list', getActiveCategory);
export { shopSubCategoryRouter };
