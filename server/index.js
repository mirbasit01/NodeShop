const express = require("express");
const cors = require("cors");
const { connectDB } = require('./dbConnection/connection');
const { restrictToAdminOnly, restrictToLoggedInUserOnly, checkAuth } = require('./middleware/auth');
const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
const PORT = 5000;

const urlRoute = require('./routes/Products');
const adminRoute = require('./routes/adminlogin/adminlogin');
const userRoute = require('./routes/userlogin/userauth');
const dashbord = require('./routes/dashboard')

app.use('/Products',checkAuth, urlRoute);
app.use('/admin', adminRoute);
app.use('/user', userRoute);
app.use('/dashboard' , dashbord)

// connect to database
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/NodeShopMern';

connectDB(MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => {
        console.error('MongoDB connection failed:', err.message);
        process.exit(1);
    });

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});