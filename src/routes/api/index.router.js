/**
 * indice de rutas de  carts y products
 * 
 */

import { Router } from 'express';
import cartRouter from './carts.router.js';
import productRouter from './products.router.js';

const router = Router();

router.use('/carts', cartRouter)
router.use('/products', productRouter)

export default router;




