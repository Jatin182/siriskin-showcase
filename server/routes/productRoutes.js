const express = require('express');
const router = express.Router();
const { getProducts, getProductBySlug, getFeaturedProducts, getBestsellers, getRelatedProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/bestsellers', getBestsellers);




router.get('/:slug', getProductBySlug);
router.get('/:slug/related', getRelatedProducts);
router.post('/', protect, adminOnly, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
