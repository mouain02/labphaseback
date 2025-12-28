const express = require('express');
const router = express.Router();
const { addProduct, getProducts, getProductById, updatePrice, deleteProduct, updateDiscountPrice, addComment, updateReviews, updateRatings, updateStockQuantity, getProductsByClientId, updateProduct } = require('../Controllers/Products');

let cloudinary;
try {
  cloudinary = require('cloudinary').v2;
  // Only configure if credentials exist
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET
    });
  }
} catch (e) {
  console.warn('Cloudinary not configured:', e.message);
}

// Get Cloudinary signature for unsigned uploads
router.post('/cloudinary-signature', (req, res) => {
  try {
    if (!cloudinary) {
      return res.status(500).json({ error: 'Cloudinary not configured' });
    }
    const timestamp = Math.round(new Date().getTime() / 1000);
    const signature = cloudinary.utils.api_sign_request(
      {
        timestamp: timestamp,
        folder: 'products'
      },
      process.env.CLOUDINARY_API_SECRET
    );
    res.json({
      timestamp,
      signature,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY
    });
  } catch (error) {
    console.error('Cloudinary signature error:', error);
    res.status(500).json({ error: error.message });
  }
});

router.post('/addProduct',addProduct);
router.get('/getProducts',getProducts);
router.post('/getProductById/:_id',getProductById);
router.post('/getProductsByClientId',getProductsByClientId);
router.delete('/deleteProduct/:_id', deleteProduct); 
router.put('/updatePrice/:_id', updatePrice); 
router.put('/updateDiscountPrice/:_id', updateDiscountPrice); 
router.put('/updateStockQuantity/:_id', updateStockQuantity); 
router.put('/updateRatings/:_id', updateRatings); 
router.put('/updateReviews/:_id', updateReviews); 
router.put('/updateProduct/:_id', updateProduct);
router.post('/addComment/:_id',addComment);

module.exports = router;