const User = require("../../models/User");
const Admin = require("../../models/Admin");
const Order = require("../../models/Order");

// get all user //
const handlegetalluser = async (req, res) => {
    try {
        const [users, admins] = await Promise.all([
            User.find({}),
            // Admin.find({})
        ]);

        // Get order statistics for each user
        const usersWithStats = await Promise.all(
            users.map(async (user) => {
                const deliveredOrders = await Order.find({ userId: user._id, status: 'delivered' });
                const totalOrders = deliveredOrders.length;
                const totalAmount = deliveredOrders.reduce((sum, order) => sum + order.totalAmount, 0);

                return {
                    ...user.toObject(),
                    totalOrders,
                    totalAmount
                };
            })
        );

        res.status(200).json({ users: usersWithStats, admins });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
// update inStock status
const userStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const bodystatus = await User.findById(id);
        if (!bodystatus) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (bodystatus.status === status) {
            return res.status(400).json({
                message: `User is already ${status ? 'active' : 'inactive'}`
            });
        }
        const updatedUserstatus = await User.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        res.status(200).json(updatedUserstatus);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
const handlegetalluserById = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select('-password');
        const orders = await Order.find({ userId: id })
            .populate('products.productId', 'name price image')
            .sort({ createdAt: -1 });

            console.log(orders , 'orders');
            

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ user, orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
const updateUserProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, userimage, number, address } = req.body;

        // Validate and process userimage if provided
        let processedImage = userimage;
        if (userimage && userimage.startsWith('data:image/')) {
            // Check if base64 image size is reasonable (max 5MB)
            const imageSizeInBytes = (userimage.length * 3) / 4;
            if (imageSizeInBytes > 5 * 1024 * 1024) {
                return res.status(400).json({ message: 'Image size too large. Maximum 5MB allowed.' });
            }

            // Validate base64 format
            const base64Pattern = /^data:image\/(jpeg|jpg|png|gif|webp);base64,/;
            if (!base64Pattern.test(userimage)) {
                return res.status(400).json({ message: 'Invalid image format. Only JPEG, PNG, GIF, and WebP are allowed.' });
            }

            processedImage = userimage;
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, email, userimage: processedImage, number, address, updatedAt: Date.now() },
            { new: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ user: updatedUser });
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    handlegetalluser,
    userStatus,
    handlegetalluserById,
    updateUserProfile
};