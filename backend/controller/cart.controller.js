import { Cart } from "../models/cartModel.js";
import { Product } from "../models/productModel.js";
import mongoose from "mongoose";

// Helper function to calculate total price
const calculateTotalPrice = (items) => {
    return items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
};

// ------------------- GET USER CART -------------------
export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'stock');

        if (!cart) {
            // Return an empty cart object if none exists for the user
            return res.status(200).json({ success: true, cart: { user: req.user._id, items: [], totalPrice: 0 } });
        }

        return res.status(200).json({ success: true, cart });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to fetch cart.", error: error.message });
    }
};


// ------------------- ADD/UPDATE ITEM TO CART -------------------
export const addItemToCart = async (req, res) => {
    try {
        const { productId, quantity, size } = req.body;

        if (!productId || !quantity || !size) {
            return res.status(400).json({ success: false, message: "Missing product ID, quantity, or size." });
        }
        
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        // Basic stock check
        if (product.stock < quantity) {
             return res.status(400).json({ success: false, message: "Insufficient stock." });
        }

        let cart = await Cart.findOne({ user: req.user._id });
        const newItem = {
            product: product._id,
            title: product.title,
            image: product.image,
            price: product.discountedPrice, // Use discounted price
            quantity: parseInt(quantity),
            size: size,
        };

        if (cart) {
            // Check if the item (same product ID AND size) already exists
            const existingItemIndex = cart.items.findIndex(item => 
                item.product.equals(productId) && item.size === size
            );

            if (existingItemIndex > -1) {
                // Update quantity if item exists
                cart.items[existingItemIndex].quantity += parseInt(quantity);
                // Re-check stock after update (better logic is needed here for a full solution)
                if (product.stock < cart.items[existingItemIndex].quantity) {
                    return res.status(400).json({ success: false, message: `Cannot add, total quantity exceeds stock (${product.stock}).` });
                }
            } else {
                // Add new item
                cart.items.push(newItem);
            }
            cart.totalPrice = calculateTotalPrice(cart.items);
            await cart.save();
        } else {
            // Create a new cart if none exists
            cart = await Cart.create({
                user: req.user._id,
                items: [newItem],
                totalPrice: newItem.price * newItem.quantity,
            });
        }

        return res.status(200).json({ success: true, message: "Item added to cart.", cart });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to add item to cart.", error: error.message });
    }
};


// ------------------- REMOVE ITEM FROM CART -------------------
export const removeItemFromCart = async (req, res) => {
    try {
        const itemId = req.params.itemId; // This is the unique ID of the item in the cart array, not the product ID

        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            return res.status(404).json({ success: false, message: "Cart not found." });
        }

        // Use Mongoose pull to remove the subdocument
        const initialItemCount = cart.items.length;
        cart.items.pull({ _id: itemId }); // Removes the item with the matching _id

        if (cart.items.length === initialItemCount) {
             return res.status(404).json({ success: false, message: "Item not found in cart." });
        }

        // Recalculate total price
        cart.totalPrice = calculateTotalPrice(cart.items);
        await cart.save();

        return res.status(200).json({ success: true, message: "Item removed from cart.", cart });
    } catch (error) {
        // Handle invalid MongoDB ID format for itemId
        if (error.name === 'CastError') {
             return res.status(400).json({ success: false, message: "Invalid item ID format." });
        }
        return res.status(500).json({ success: false, message: "Failed to remove item from cart.", error: error.message });
    }
};


// ------------------- CLEAR CART -------------------
export const clearCart = async (req, res) => {
    try {
        const cart = await Cart.findOneAndDelete({ user: req.user._id });

        if (!cart) {
            return res.status(404).json({ success: false, message: "Cart already empty or not found." });
        }

        return res.status(200).json({ success: true, message: "Cart cleared successfully." });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to clear cart.", error: error.message });
    }
};