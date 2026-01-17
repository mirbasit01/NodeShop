const express = require('express');
const router = express.Router();
const { handleUserRegister, handleUserLogin } = require('../../controllers/user/auth');
const { handlegetalluser, userStatus, handlegetalluserById , updateUserProfile } = require('../../controllers/user/user');
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus, getOrderById } = require('../../controllers/user/order');
const { restrictToAdminOnly, restrictToLoggedInUserOnly } = require('../../middleware/auth');
 
router.post('/register', handleUserRegister);
router.post('/login', handleUserLogin);
router.get('/getalluser',restrictToAdminOnly, handlegetalluser)
router.put('/Status/:id',restrictToAdminOnly, userStatus)

// Order routes
router.post('/orders', restrictToLoggedInUserOnly, createOrder);
router.get('/orders', restrictToLoggedInUserOnly, getUserOrders);
router.get('/orders/:id', restrictToLoggedInUserOnly, getOrderById);
router.get('/admin/orders', restrictToAdminOnly, getAllOrders);
router.put('/admin/orders/:id/status', restrictToAdminOnly, updateOrderStatus);

// user routes
router.get('/profile/:id', restrictToLoggedInUserOnly, handlegetalluserById);
router.put('/profile/:id', restrictToLoggedInUserOnly, updateUserProfile);


module.exports = router;