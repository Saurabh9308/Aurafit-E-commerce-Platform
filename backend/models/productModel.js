import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, 'A product title is required'],
        trim: true,
        maxLength: [100, 'Product title cannot exceed 100 characters'],
    },
    description: {
        type: String,
        required: [true, 'A product description is required'],
    },
    brand: {
        type: String,
        required: [true, 'Product brand is required'],
        trim: true,
    },


    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative'],
    },
    oldPrice: {
        type: Number,
        min: [0, 'Old price cannot be negative'],
        default: null,
    },
    discountedPrice: {
        type: Number,
        min: [0, 'Discounted price cannot be negative'],
        required: true, // Should be calculated before saving
    },
    isNew: {
        type: Boolean,
        default: true,
    },


    category: {
        type: String,
        required: [true, 'Product category (men, women, kids) is required'],
        enum: ['men', 'women', 'kids'],
    },
    type: { 
        type: String,
        required: [true, 'Product type is required'],
        trim: true,
    },


    stock: {
        type: Number,
        required: [true, 'Product stock quantity is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0,
    },
    size: {
        type: [String], 
        required: [true, 'Available sizes are required'],
    },
    

    image: {
        type: String,
        required: [true, 'Product image URL is required'],
    },
    rating: {
        type: Number,
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot be more than 5'],
        default: 0,
    },

}, {
    timestamps: true 
});

export const Product = mongoose.model('Product', ProductSchema);