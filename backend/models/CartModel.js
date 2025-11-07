import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
    productId: {
        type: String,
        required: true,
    },
    qty: {
        type: Number,
        required: true,
        default: 1,
    }
})

export const Cart = mongoose.model('Cart', cartItemSchema);