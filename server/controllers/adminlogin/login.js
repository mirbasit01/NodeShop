const Admin = require('../../models/Admin');
const { setAdmin } = require('../../service/auth');

const handleAdminLogin = async (req, res) => {

    const { email, password } = req.body;

    try {
        const admin = await Admin.findOne({ email, password });
        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        if (admin.status === 'inactive') {
            return res.status(401).json({
                success: false,
                error: 'Admin is not active'
            });
        }
        const token = setAdmin(admin);
        return res.status(200).json({
            success: true,
            message: 'Admin login successful',
            token: token,
            admin
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            error: 'Login failed'
        });
    }
};


// register admin
const handleAdminRegister = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const newAdmin = await Admin.create({ name, email, password });

        return res.status(201).json({
            success: true,
            message: 'Admin registered successfully',
            newAdmin
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                error: 'Email already exists'
            });
        }
        return res.status(500).json({
            success: false,
            error: 'Registration failed'
        });
    }
};
module.exports = { handleAdminLogin, handleAdminRegister };