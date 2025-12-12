import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.ObjectId,
        ref: 'Product', // Reference the Product model
        required: true,
    },
    title: { // Store key product info to prevent extra lookups
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    price: { // Price at the time of adding to cart
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        default: 1,
        min: [1, 'Quantity must be at least 1'],
    },
    size: {
        type: String,
        required: true, // Track the size chosen by the user
    },
});

const cartSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.ObjectId,
            ref: 'User', // Reference the User model
            required: true,
            unique: true, // A user can only have one active cart
        },
        items: [cartItemSchema], // Array of cart items
        totalPrice: {
            type: Number,
            required: true,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

export const Cart = mongoose.model('Cart', cartSchema);