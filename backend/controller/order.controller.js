import { Order } from "../models/orderModel.js";
import { Cart } from "../models/cartModel.js";
import { Product } from "../models/productModel.js";


// Helper function to update stock after an order is placed/deleted
async function updateStock(productId, quantity) {
    const product = await Product.findById(productId);
    if (product) {
        product.stock = product.stock - quantity;
        await product.save({ validateBeforeSave: false }); 
    }
}


// ------------------- CREATE NEW ORDER (User) -------------------
export const createOrder = async (req, res) => {
    try {
        const { shippingInfo, paymentInfo } = req.body;
        
        // 1. Fetch User's Cart
        const cart = await Cart.findOne({ user: req.user._id });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ 
                success: false, 
                message: "Cannot create an order with an empty cart." 
            });
        }

        // 2. Prepare Order Items and Prices
        // Map cart items to order items schema
        const orderItems = cart.items.map(item => ({
            product: item.product,
            title: item.title,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
            size: item.size
        }));

        // In a real app, itemsPrice, taxPrice, shippingPrice would be calculated here
        // For simplicity, we'll set base values.
        const itemsPrice = cart.totalPrice;
        const taxPrice = itemsPrice * 0.10; // 10% tax example
        const shippingPrice = itemsPrice > 500 ? 0 : 50; // Free shipping over $500
        const totalPrice = itemsPrice + taxPrice + shippingPrice;

        // 3. Create the Order
        const order = await Order.create({
            shippingInfo,
            orderItems,
            user: req.user._id,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            paymentInfo, // Assuming status is handled by a gateway, default is 'Pending'
            paidAt: new Date(Date.now()), // Mocking immediate payment for now
        });

        // 4. Update Product Stock and Clear Cart
        for (const item of order.orderItems) {
            await updateStock(item.product, item.quantity);
        }
        
        // Clear the user's cart after successful order creation
        await Cart.findOneAndDelete({ user: req.user._id });


        res.status(201).json({
            success: true,
            message: "Order placed successfully.",
            order,
        });

    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            message: "Failed to create order.", 
            error: error.message 
        });
    }
};


// ------------------- GET SINGLE ORDER DETAILS (User/Admin) -------------------
export const getSingleOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("user", "firstName lastName email") // Get user details
            .populate("orderItems.product", "title"); // Get product details

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." });
        }
        
        // Security check: Only the owner or an Admin can view the order
        if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: "Access denied. Not authorized to view this order." });
        }

        res.status(200).json({ success: true, order });

    } catch (error) {
        if (error.name === "CastError") {
             return res.status(400).json({ success: false, message: `Resource not found. Invalid ID: ${req.params.id}` });
        }
        return res.status(500).json({ success: false, message: "Failed to fetch order.", error: error.message });
    }
};


// ------------------- GET LOGGED-IN USER ORDERS (User) -------------------
export const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id });

        res.status(200).json({
            success: true,
            ordersCount: orders.length,
            orders,
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to fetch user orders.", error: error.message });
    }
};


// ------------------- GET ALL ORDERS (Admin) -------------------
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("user", "firstName email");

        let totalAmount = 0;
        orders.forEach((order) => {
            totalAmount += order.totalPrice;
        });

        res.status(200).json({
            success: true,
            totalAmount,
            orders,
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to fetch all orders.", error: error.message });
    }
};


// ------------------- UPDATE ORDER STATUS (Admin) -------------------
export const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." });
        }

        const newStatus = req.body.status;
        if (!newStatus) {
            return res.status(400).json({ success: false, message: "New status is required in the request body." });
        }

        // Prevent updating a delivered order
        if (order.orderStatus === "Delivered") {
            return res.status(400).json({
                success: false,
                message: "You have already delivered this order.",
            });
        }
        
        // NOTE: If status changes from 'Processing' to 'Cancelled' (not shown in simple logic), 
        // you would need to increase stock back using the updateStock helper with a negative quantity.
        
        order.orderStatus = newStatus;

        if (req.body.status === "Delivered") {
            order.deliveredAt = Date.now();
        }

        await order.save();
        res.status(200).json({
            success: true,
            message: `Order status updated to ${newStatus}.`,
            order,
        });

    } catch (error) {
         if (error.name === "CastError") {
             return res.status(400).json({ success: false, message: `Resource not found. Invalid ID: ${req.params.id}` });
        }
        return res.status(500).json({ success: false, message: "Failed to update order status.", error: error.message });
    }
};


// ------------------- DELETE ORDER (Admin) -------------------
export const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." });
        }
        
        // NOTE: If deleting an order that was NOT cancelled, you must restore product stock.

        await Order.deleteOne({ _id: req.params.id });

        res.status(200).json({
            success: true,
            message: "Order deleted successfully.",
        });

    } catch (error) {
        if (error.name === "CastError") {
             return res.status(400).json({ success: false, message: `Resource not found. Invalid ID: ${req.params.id}` });
        }
        return res.status(500).json({ success: false, message: "Failed to delete order.", error: error.message });
    }
};