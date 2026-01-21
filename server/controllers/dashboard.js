const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Products');

const getDashboardStats = async (req, res) => {
    try {
        const now = new Date();
        const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const twoMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 2, 1);

        // Current month stats
        const totalOrders = await Order.countDocuments();
        const currentMonthOrders = await Order.countDocuments({ createdAt: { $gte: currentMonth } });
        const lastMonthOrders = await Order.countDocuments({
            createdAt: { $gte: lastMonth, $lt: currentMonth }
        });

        // Revenue calculations
        const revenueResult = await Order.aggregate([
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);
        const totalRevenue = revenueResult[0]?.total || 0;

        const currentMonthRevenue = await Order.aggregate([
            { $match: { createdAt: { $gte: currentMonth } } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);
        const lastMonthRevenue = await Order.aggregate([
            { $match: { createdAt: { $gte: lastMonth, $lt: currentMonth } } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);

        // Users calculations
        const totalUsers = await User.countDocuments();
        const currentMonthUsers = await User.countDocuments({ createdAt: { $gte: currentMonth } });
        const lastMonthUsers = await User.countDocuments({
            createdAt: { $gte: lastMonth, $lt: currentMonth }
        });

        // Products calculations
        const totalProducts = await Product.countDocuments();
        const currentMonthProducts = await Product.countDocuments({ createdAt: { $gte: currentMonth } });
        const lastMonthProducts = await Product.countDocuments({
            createdAt: { $gte: lastMonth, $lt: currentMonth }
        });

        // Calculate percentage changes
        const calculateChange = (current, previous) => {
            if (previous === 0) return current > 0 ? '+100%' : '0%';
            const change = ((current - previous) / previous) * 100;
            return change >= 0 ? `+${Math.round(change)}%` : `${Math.round(change)}%`;
        };

        const ordersChange = calculateChange(currentMonthOrders, lastMonthOrders);
        const revenueChange = calculateChange(
            currentMonthRevenue[0]?.total || 0,
            lastMonthRevenue[0]?.total || 0
        );
        const usersChange = calculateChange(currentMonthUsers, lastMonthUsers);
        const productsChange = calculateChange(currentMonthProducts, lastMonthProducts);

        // Recent Orders (last 5)
        const recentOrders = await Order.find()
            .populate('userId', 'name email')
            .populate('products.productId', 'name')
            .sort({ createdAt: -1 })
            .limit(5);

        // Top Products by sales
        const topProducts = await Order.aggregate([
            { $unwind: "$products" },
            {
                $group: {
                    _id: "$products.productId",
                    sales: { $sum: "$products.quantity" },
                    revenue: { $sum: { $multiply: ["$products.price", "$products.quantity"] } }
                }
            },
            { $sort: { sales: -1 } },
            { $limit: 4 },
            {
                $lookup: {
                    from: "products",
                    localField: "_id",
                    foreignField: "_id",
                    as: "productInfo"
                }
            }
        ]);

        res.status(200).json({
            stats: {
                totalOrders,
                totalRevenue,
                totalUsers,
                totalProducts,
                ordersChange,
                revenueChange,
                usersChange,
                productsChange
            },
            recentOrders: recentOrders.map(order => ({
                id: order._id,
                customer: order.userId?.name || 'Unknown',
                amount: order.totalAmount,
                status: order.status,
                date: order.createdAt
            })),
            topProducts: topProducts.map(product => ({
                name: product.productInfo[0]?.name || 'Unknown',
                sales: product.sales,
                revenue: product.revenue
            }))
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboardStats };