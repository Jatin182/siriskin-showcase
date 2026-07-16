import api from './api';

export const productService = {
  getProducts: (params) => api.get('/products', { params }),
  getProductBySlug: (slug) => api.get(`/products/${slug}`),
  getFeatured: () => api.get('/products/featured'),
  getBestsellers: () => api.get('/products/bestsellers'),
  getRelated: (slug) => api.get(`/products/${slug}/related`),
  getReviews: (productId, params) => api.get(`/reviews/product/${productId}`, { params }),
  createReview: (productId, data) => api.post(`/reviews/product/${productId}`, data),
  markReviewHelpful: (reviewId) => api.put(`/reviews/${reviewId}/helpful`),
};
