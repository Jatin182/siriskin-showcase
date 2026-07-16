const { v4: uuidv4 } = require('uuid');
const { successResponse, errorResponse, paginatedResponse } = require('../utils/apiResponse');

const mockReviews = [
  { id: 'REV-001', productId: 'SKU-001', userId: 'USER-001', userName: 'Priya S.', rating: 5, headline: 'Transformed my skin in 2 weeks!', body: 'I\'ve tried every vitamin C serum on the market and nothing comes close to this. My dark spots are visibly lighter and my skin has this incredible glow. The saffron scent is divine. Worth every rupee!', skinType: 'combination', verified: true, helpful: 47, createdAt: '2024-03-20T10:00:00Z', images: [] },
  { id: 'REV-002', productId: 'SKU-001', userId: 'USER-002', userName: 'Ananya R.', rating: 5, headline: 'Best investment for my skin', body: 'I was skeptical about the price but after 3 weeks of consistent use, the results speak for themselves. Even my dermatologist noticed the improvement. The texture is luxurious and absorbs beautifully.', skinType: 'dry', verified: true, helpful: 32, createdAt: '2024-03-15T14:30:00Z', images: [] },
  { id: 'REV-003', productId: 'SKU-001', userId: 'USER-003', userName: 'Kavya N.', rating: 4, headline: 'Great serum, slightly stings at first', body: 'At 20% vitamin C, there is a slight tingle on first application which is normal. After 2 weeks my skin adjusted and now it feels amazing. The gold flecks are a nice touch!', skinType: 'oily', verified: true, helpful: 18, createdAt: '2024-02-28T09:15:00Z', images: [] },
  { id: 'REV-004', productId: 'SKU-007', userId: 'USER-001', userName: 'Priya S.', rating: 5, headline: 'Finally! Zero white cast SPF for Indian skin', body: 'As a brown-skinned woman, SPF has always been a nightmare. This absorbs completely, no white cast, no greasy feeling. I wear it every single day under makeup.', skinType: 'combination', verified: true, helpful: 89, createdAt: '2024-04-01T11:00:00Z', images: [] },
  { id: 'REV-005', productId: 'SKU-019', userId: 'USER-003', userName: 'Kavya N.', rating: 5, headline: 'The only kajal I\'ll ever use', body: 'I have tried 20+ kajals in my life. None last like this. 36 hours is not an exaggeration. I wore it through my cousin\'s 3-day wedding and it was perfect throughout.', skinType: 'oily', verified: true, helpful: 134, createdAt: '2024-04-10T16:20:00Z', images: [] },
  { id: 'REV-006', productId: 'SKU-021', userId: 'USER-002', userName: 'Ananya R.', rating: 5, headline: 'Red Veil is my signature color', body: 'The formula is incredible — stays all day, doesn\'t dry out my lips, and the liner keeps it perfectly in place. I\'ve repurchased Red Veil 4 times now. This is luxury lipstick done right.', skinType: 'dry', verified: true, helpful: 62, createdAt: '2024-03-25T13:45:00Z', images: [] },
];

const getReviews = (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 5, rating, skinType } = req.query;

    let reviews = mockReviews.filter(r => r.productId === productId);
    if (rating) reviews = reviews.filter(r => r.rating === parseInt(rating));
    if (skinType) reviews = reviews.filter(r => r.skinType === skinType);

    const total = reviews.length;
    const start = (parseInt(page) - 1) * parseInt(limit);
    const paginated = reviews.slice(start, start + parseInt(limit));

    const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0;
    const distribution = [5, 4, 3, 2, 1].map(star => ({
      star, count: reviews.filter(r => r.rating === star).length
    }));

    return res.json({ success: true, data: paginated, pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) }, meta: { avgRating: parseFloat(avgRating), distribution } });
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const createReview = (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, headline, body, skinType, images = [] } = req.body;
    if (!rating || !body) return errorResponse(res, 'Rating and review body are required', 400);

    const existing = mockReviews.find(r => r.productId === productId && r.userId === req.user.id);
    if (existing) return errorResponse(res, 'You have already reviewed this product', 409);

    const review = {
      id: `REV-${uuidv4().slice(0, 8).toUpperCase()}`,
      productId, userId: req.user.id, userName: req.user.name,
      rating: parseInt(rating), headline: headline || '',
      body, skinType: skinType || 'all', verified: true, helpful: 0,
      createdAt: new Date().toISOString(), images
    };
    mockReviews.push(review);
    return successResponse(res, review, 'Review submitted', 201);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const markHelpful = (req, res) => {
  const review = mockReviews.find(r => r.id === req.params.reviewId);
  if (!review) return errorResponse(res, 'Review not found', 404);
  review.helpful += 1;
  return successResponse(res, { helpful: review.helpful }, 'Marked as helpful');
};

const deleteReview = (req, res) => {
  const idx = mockReviews.findIndex(r => r.id === req.params.reviewId);
  if (idx === -1) return errorResponse(res, 'Review not found', 404);
  mockReviews.splice(idx, 1);
  return successResponse(res, null, 'Review deleted');
};

module.exports = { getReviews, createReview, markHelpful, deleteReview };
