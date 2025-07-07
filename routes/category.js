import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	addCategory,
	deleteCategory,
	getActiveCategoryByCategoryId,
	getActiveCategory,
	getActiveCategoryByShopCategoryId,
	getAllCategory,
	updateCategory,
	categoryDetails,
	getActiveCannabisCategory,
	insertAutoCategoryMappings,
	updateAutoCategoryMappings,
	getAllMappingCategory,
	getAutoCategoryMapping
} from '../controllers/CategoryController.js';
const categoryRouter = express.Router();
//new
categoryRouter.post('/add-category', authenticate([allowedRoles.Admin]), addCategory);
categoryRouter.put('/update-category/:id', authenticate([allowedRoles.Admin]), updateCategory);

categoryRouter.delete('/delete-category/:id', authenticate([allowedRoles.Admin]), deleteCategory);
categoryRouter.get('/category-list', authenticate([allowedRoles.Admin]), getAllCategory);

categoryRouter.get(
	'/active-category-by-category-id',
	authenticate([allowedRoles.Cannabis, allowedRoles.Seed, allowedRoles.Accessories, allowedRoles.Admin]),
	getActiveCategoryByCategoryId
);
categoryRouter.get('/details/:id', authenticate([allowedRoles.Admin]), categoryDetails);
//public Route API
categoryRouter.get('/active-category-list', getActiveCategory);
categoryRouter.get('/active-cannabis-category-list', authenticate([allowedRoles.Admin, allowedRoles.Cannabis]), getActiveCannabisCategory);
categoryRouter.post('/add-system-and-metrc-category', authenticate([allowedRoles.Admin]), insertAutoCategoryMappings);
categoryRouter.put('/update-system-and-metrc-category/:id', authenticate([allowedRoles.Admin]), updateAutoCategoryMappings);
categoryRouter.get('/get-system-and-metrc-category', authenticate([allowedRoles.Admin]), getAllMappingCategory);
categoryRouter.get('/get-system-and-metrc-category/:id', authenticate([allowedRoles.Admin]), getAutoCategoryMapping);
categoryRouter.get('/get-category-by-shop-category-id/:id', getActiveCategoryByShopCategoryId);
export { categoryRouter };
