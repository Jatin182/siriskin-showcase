const express = require('express');
const router = express.Router();
const { getReviews, createReview, markHelpful, deleteReview } = require('../controllers/reviewController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/product/:productId', getReviews);
router.post('/product/:productId', protect, createReview);
router.put('/:reviewId/helpful', protect, markHelpful);
router.delete('/:reviewId', protect, adminOnly, deleteReview);

module.exports = router;
