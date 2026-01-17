const express = require('express');
const router = express.Router();
const { restrictToAdminOnly, checkAuth, restrictToLoggedInUserOnly } = require('../middleware/auth');
const {
    addProducts,
    getProducts,
    handleGetProductsbyId,
    handledeleteProductsbyId,
    handleUpUpdatebyId,
    updateInStock
} = require("../controllers/Products")

router.get('/',checkAuth, getProducts );
router.post('/', restrictToAdminOnly, addProducts);
router.put('/stock/:id', restrictToAdminOnly, updateInStock);
router.get('/:id',checkAuth, handleGetProductsbyId);
router.delete('/:id', restrictToAdminOnly, handledeleteProductsbyId);
router.put('/:id', restrictToAdminOnly, handleUpUpdatebyId);

module.exports = router;