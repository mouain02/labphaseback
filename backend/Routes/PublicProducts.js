const express = require('express');
const router = express.Router();
const Product = require('../Models/Products');

// Public endpoints that match frontend expectations
// GET /api/products -> returns an array of products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json(products);
  } catch (err) {
    return res.status(500).json({ msg: 'Error fetching products', error: err.message });
  }
});

// GET /api/products/categories -> returns list of distinct categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    const formatted = categories.map(c => ({ id: c, name: c }));
    return res.status(200).json(formatted);
  } catch (err) {
    return res.status(500).json({ msg: 'Error fetching categories', error: err.message });
  }
});

// GET /api/products/:id -> returns single product object
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    return res.status(200).json(product);
  } catch (err) {
    return res.status(500).json({ msg: 'Error fetching product', error: err.message });
  }
});

module.exports = router;
