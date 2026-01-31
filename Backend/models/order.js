import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: [true, 'Product is required'],
    },
    quantity: {
        type: Number,
        required: [true, 'Quantity is required'],
    },
});


const orderSchema = new mongoose.Schema({
    orderPrice:{
        type: Number,
        required: [true, 'Order price is required'],
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Customer is required'],
    },
    orderItems: [orderItemSchema],

    address: {
        type: String,
        required: [true, 'Address is required'],
    },
    phone: {
        type: String,
        required: [true, 'Phone is required'],
    },
    status: {
        type: String,
        enum: ['PENDING', 'CANCELED', 'DELIVERED'],
        default: 'PENDING',
    },


},
{timestamps: true}
)

export const Order = mongoose.model('Order', orderSchema);