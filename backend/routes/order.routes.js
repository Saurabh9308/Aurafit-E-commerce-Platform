import express from 'express';
import { 
    createOrder,
    getSingleOrder,
    myOrders,
    getAllOrders,
    updateOrderStatus,
    deleteOrder,
} from '../controller/order.controller.js';
import { protect } from '../middleware/user.middleware.js';
import { authorizeRoles } from '../middleware/authorizeRoles.middleware.js';

const router = express.Router();

// --- User Routes ---
// Create a new order from the cart
router.post('/create', protect, createOrder); 
// Get details of a single order by ID
router.get('/:id', protect, getSingleOrder); 
// Get all orders made by the logged-in user
router.get('/me', protect, myOrders); 

// --- Admin Routes ---
// Get all orders in the system
router.get('/', protect, authorizeRoles('admin'), getAllOrders);
// Update the status of an order (e.g., Shipped, Delivered)
router.put('/:id', protect, authorizeRoles('admin'), updateOrderStatus);
// Delete an order
router.delete('/:id', protect, authorizeRoles('admin'), deleteOrder); 

export default router;