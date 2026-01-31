import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    description: {
        type: String,
        required: [true, 'Product description is required'],
    },
    name: {
        type: String,
        required: [true, 'Product name is required'],
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        default: 0,
    },
    stock:{
        type: Number,
        required: [true, 'Product stock is required'],
        default: 0,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Product category is required'],
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Product owner is required'],
    },
    image: {
        type: String,
        required: [true, 'Product image is required'],
    },
},
{timestamps: true}
)

export const Product = mongoose.model('Product', productSchema);

