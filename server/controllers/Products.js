const Product = require("../models/Products");


// post req
const addProducts = async (req, res) => {
    const {
        name,
        price,
        description,
        shortdescription,
        category,
        image,
        originalPrice,
        rating,
        reviews,
        features,
        inStock,
        quantity,
        isTopProduct



    } = req.body;
    try {
        const product = await Product.create({
            name,
            price,
            description,
            shortdescription,
            category,
            image,
            originalPrice,
            rating,
            reviews,
            features,
            inStock,
            quantity,
            isTopProduct


        });
        res.status(201).json({ msg: 'Product Created', product: product })
    } catch (error) {
        res.status(409).json({ message: error.message });
    }
}

// Get req
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        const Role = req.user ? req.user.role : 'guest';

        res.status(200).json({
            products,
            Role,
            message: `Products fetched by ${Role}`
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
// Get by Id 
const handleGetProductsbyId = async (req, res) => {
    try {
        const { id } = req.params;
        const Role = req.user ? req.user.role : 'guest';

        if (!id || id === 'undefined') {
            return res.status(400).json({ message: 'Invalid product ID' });
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({
            product,
            Role,
            message: `Product fetched by ${Role}`
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log(error.message);
    }
}

// delet by id
const handledeleteProductsbyId = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// update by id
const handleUpUpdatebyId = async (req, res) => {

    try {
        const { id } = req.params;
        const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({
            message: error.message
            //  console.log(error.message);
        });


    }
}
// update inStock status
const updateInStock = async (req, res) => {
    try {
        const { id } = req.params;
        const { inStock } = req.body;
        const currentProduct = await Product.findById(id);
        if (!currentProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        if (currentProduct.inStock === inStock) {
            return res.status(400).json({
                message: `Product is already ${inStock ? 'active' : 'inactive'}`
            });
        }
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { inStock },
            { new: true }
        );

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    addProducts,
    getProducts,
    handleGetProductsbyId,
    handledeleteProductsbyId,
    handleUpUpdatebyId,
    updateInStock
};