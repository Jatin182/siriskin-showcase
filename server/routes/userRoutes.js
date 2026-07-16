const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getWishlist, addToWishlist, removeFromWishlist, getAddresses, addAddress, getRewards, changePassword } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/password', protect, changePassword);
router.get('/wishlist', protect, getWishlist);
router.post('/wishlist', protect, addToWishlist);
router.delete('/wishlist/:productId', protect, removeFromWishlist);
router.get('/addresses', protect, getAddresses);
router.post('/addresses', protect, addAddress);
router.get('/rewards', protect, getRewards);

module.exports = router;
