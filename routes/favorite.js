import express from 'express';

import { authenticate } from '../middleware/jwt.js';
import { allowedRoles } from '../config.js';
import {
	addFavoriteProduct,
	addFavoriteStore,
	deleteFavorite,
	favoriteProductList,
	favoriteStoreList,
	subscriberStoreListbyVendor
} from '../controllers/Favorites.js';
const favoriteRouter = express.Router();
//new
favoriteRouter.post('/add-favorite-product', authenticate([allowedRoles.Customer]), addFavoriteProduct);
favoriteRouter.post('/add-favorite-store', authenticate([allowedRoles.Customer]), addFavoriteStore);
favoriteRouter.get('/favorite-product-list', authenticate([allowedRoles.Customer]), favoriteProductList);
favoriteRouter.get('/favorite-store-list', authenticate([allowedRoles.Customer]), favoriteStoreList);
favoriteRouter.get(
	'/subscriber-store-list-by-vendor',
	authenticate([allowedRoles.Cannabis, allowedRoles.Accessories, allowedRoles.Seed]),
	subscriberStoreListbyVendor
);
favoriteRouter.delete('/favorite-delete/:id', authenticate([allowedRoles.Customer]), deleteFavorite);

export { favoriteRouter };
