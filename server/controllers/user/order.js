const Order = require('../../models/Order');
const Product = require('../../models/Products');
const User = require('../../models/User');

// Create new order
const createOrder = async (req, res) => {
    try {
        const { products, shippingAddress } = req.body;
        const userId = req.user.id;

        // Calculate total amount and check stock
        let totalAmount = 0;
        const orderProducts = [];

        for (const item of products) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product not found: ${item.productId}` });
            }
            
            // Check if enough quantity available
            if (product.quantity < item.quantity) {
                return res.status(400).json({ 
                    message: `Insufficient stock for ${product.name}. Available: ${product.quantity}, Requested: ${item.quantity}` 
                });
            }
            
            const itemTotal = product.price * item.quantity;
            totalAmount += itemTotal;
            
            orderProducts.push({
                productId: item.productId,
                quantity: item.quantity,
                price: product.price
            });
        }

        // Reduce product quantities
        for (const item of products) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { quantity: -item.quantity } }
            );
        }

        const order = new Order({
            userId,
            products: orderProducts,
            totalAmount,
            shippingAddress
        });

        await order.save();
        
        const populatedOrder = await Order.findById(order._id)
            .populate('userId', 'name email')
            .populate('products.productId', 'name price image');

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order: populatedOrder
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user orders
const getUserOrders = async (req, res) => {
    try {
        const userId = req.user.id;
        const orders = await Order.find({ userId })
            .populate('products.productId', 'name price image')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all orders (Admin only)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('userId', 'name email')
            .populate('products.productId', 'name price image')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update order status (Admin only)
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const currentOrder = await Order.findById(id);
        if (!currentOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }

        const previousStatus = currentOrder.status;

        // Handle quantity restoration for cancelled orders
        if (status === 'cancelled' && previousStatus !== 'cancelled') {
            for (const item of currentOrder.products) {
                await Product.findByIdAndUpdate(
                    item.productId,
                    { $inc: { quantity: item.quantity } }
                );
            }
        }

        const order = await Order.findByIdAndUpdate(
            id,
            { status, updatedAt: Date.now() },
            { new: true }
        ).populate('userId', 'name email')
         .populate('products.productId', 'name price image');

        res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single order
const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const order = await Order.findOne({ _id: id, userId })
            .populate('products.productId', 'name price image description');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({
            success: true,
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getAllOrders,
    updateOrderStatus,
    getOrderById
};