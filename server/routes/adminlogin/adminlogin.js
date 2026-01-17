const express = require('express');
const router = express.Router();
const { handleAdminLogin, handleAdminRegister } = require('../../controllers/adminlogin/login');

router.post('/loginadmin', handleAdminLogin);
router.post('/registeradmin', handleAdminRegister);

module.exports = router;