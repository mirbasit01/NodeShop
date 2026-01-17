const User = require("../../models/User");
const { setUser } = require('../../service/auth');

// register user
const handleUserRegister = async (req, res) => {
    const { name, email, password, userimage, number } = req.body;

    try {
        const newUser = await User.create({ name, email, password, userimage, number });
        // const token = setUser(newUser);

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            // token: token,
            newUser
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

// login user
const handleUserLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email, password });

        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid username or password'
            });
        }
        if (user.status === 'inactive') {
            return res.status(401).json({
                success: false,
                error: 'User is not active'
            });
        }

        const token = setUser(user);

        return res.status(200).json({
            success: true,
            message: 'User login successful',
            token: token,
            user
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            error: 'Login failed'
        });
    }
};



module.exports = {
    handleUserRegister,
    handleUserLogin,
};