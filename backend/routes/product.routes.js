import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductDetails, updateProduct } from '../controller/product.controller.js';
import { protect } from '../middleware/user.middleware.js';
import {authorizeRoles} from '../middleware/authorizeRoles.middleware.js'
const router = express.Router();

router.post('/createProduct', protect, authorizeRoles('admin'), createProduct);
router.put('/updateProduct/:id', protect, authorizeRoles('admin'), updateProduct);
router.delete('/deleteProduct/:id', protect, authorizeRoles('admin'), deleteProduct);

router.get('/', getAllProducts);
router.get('/:id', getProductDetails);
export default router;