const express = require('express');
const { getDashboardStats } = require('../controllers/dashboard');
const { restrictToAdminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', restrictToAdminOnly, getDashboardStats);

module.exports = router;