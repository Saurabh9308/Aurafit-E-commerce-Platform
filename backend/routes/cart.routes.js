import express from 'express';
import { 
    getCart, 
    addItemToCart, 
    removeItemFromCart, 
    clearCart 
} from '../controller/cart.controller.js';
import { protect } from '../middleware/user.middleware.js';

const router = express.Router();

// All cart operations require the user to be logged in
router.route('/')
    .get(protect, getCart)
    .post(protect, addItemToCart)
    .delete(protect, clearCart);

router.route('/:itemId').delete(protect, removeItemFromCart);

export default router;