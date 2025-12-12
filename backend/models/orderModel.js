import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.ObjectId,
        ref: 'Product',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    price: { // Price at the time of purchase
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    size: {
        type: String,
        required: true,
    },
});

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true,
        },
        shippingInfo: {
            address: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            country: { type: String, required: true },
            pinCode: { type: String, required: true },
            phoneNo: { type: String, required: true },
        },
        orderItems: [orderItemSchema], // The contents of the order
        
        itemsPrice: { type: Number, required: true, default: 0 },
        taxPrice: { type: Number, required: true, default: 0 },
        shippingPrice: { type: Number, required: true, default: 0 },
        totalPrice: { type: Number, required: true, default: 0 },

        paymentInfo: {
            id: { type: String }, // Transaction ID from payment gateway
            status: { type: String, default: 'Pending' },
        },
        
        paidAt: { type: Date }, // Date of successful payment

        orderStatus: {
            type: String,
            required: true,
            default: 'Processing',
            enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'],
        },
        deliveredAt: Date,

    },
    {
        timestamps: true,
    }
);

export const Order = mongoose.model('Order', orderSchema);