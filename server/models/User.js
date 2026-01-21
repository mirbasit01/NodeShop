const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: 'user',
        default: 'user'
    },
    userimage: {
        type: String,
        default: '',
        maxlength: 10000000 // Allow up to ~10MB for base64 images
    },
    number: {
        type: String,
        default: ''
        
    },
    address: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
     createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
    
});

const User = mongoose.model('User', UserSchema);
module.exports = User;