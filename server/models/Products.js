const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    shortdescription: String,
    category: {
        type: String,
        enum: ['Electronics', 'Accessories', 'Home', 'Fashion', 'cancelled'],
    },
    image: String,
    originalPrice: Number,
    rating: Number,
    reviews: Number,
    features: [],
    inStock: Boolean,
    quantity: Number,
    isTopProduct: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }



},)

const Product = mongoose.model('Product', ProductSchema)
module.exports = Product;