const { mockProducts } = require('../data/mockProducts');
const Product = require('../models/Product');
const { successResponse, errorResponse, paginatedResponse } = require('../utils/apiResponse');

const useDB = () => process.env.MONGODB_ENABLED === 'true';

const getProducts = async (req, res) => {
  try {
    const { category, subcategory, concern, skinType, minPrice, maxPrice, rating, badge, sort, page = 1, limit = 12, search } = req.query;
    const pg = parseInt(page);
    const lim = parseInt(limit);

    if (useDB()) {
      const query = {};
      if (search) query.$text = { $search: search };
      if (category) query.category = category.toLowerCase();
      if (subcategory) query.subcategory = subcategory.toLowerCase();
      if (concern) query.concerns = concern;
      if (skinType && skinType !== 'all') query.skinType = skinType;
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseInt(minPrice);
        if (maxPrice) query.price.$lte = parseInt(maxPrice);
      }
      if (rating) query.rating = { $gte: parseFloat(rating) };
      if (badge) query.badge = badge;

      let sortObj = { displayOrder: 1, isBestseller: -1 };
      if (sort === 'price_asc') sortObj = { price: 1 };
      else if (sort === 'price_desc') sortObj = { price: -1 };
      else if (sort === 'newest') sortObj = { isNewArrival: -1, createdAt: -1 };
      else if (sort === 'rating') sortObj = { rating: -1 };

      const total = await Product.countDocuments(query);
      const products = await Product.find(query).sort(sortObj).skip((pg - 1) * lim).limit(lim).lean();
      return paginatedResponse(res, products, total, pg, lim);
    }

    // Mock fallback
    let products = [...mockProducts];
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.shortDescription || '').toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        (p.subcategory || '').toLowerCase().includes(q)
      );
    }
    if (category) products = products.filter(p => p.category === category.toLowerCase());
    if (subcategory) products = products.filter(p => p.subcategory === subcategory.toLowerCase());
    if (concern) products = products.filter(p => p.concerns.includes(concern));
    if (skinType && skinType !== 'all') products = products.filter(p => p.skinType.includes(skinType));
    if (minPrice) products = products.filter(p => p.price >= parseInt(minPrice));
    if (maxPrice) products = products.filter(p => p.price <= parseInt(maxPrice));
    if (rating) products = products.filter(p => p.rating >= parseFloat(rating));
    if (badge) products = products.filter(p => p.badge === badge);
    switch (sort) {
      case 'price_asc': products.sort((a, b) => a.price - b.price); break;
      case 'price_desc': products.sort((a, b) => b.price - a.price); break;
      case 'newest': products.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0)); break;
      case 'rating': products.sort((a, b) => b.rating - a.rating); break;
      default: products.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }
    const total = products.length;
    const paginated = products.slice((pg - 1) * lim, pg * lim);
    return paginatedResponse(res, paginated, total, pg, lim);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getProductBySlug = async (req, res) => {
  try {
    if (useDB()) {
      const product = await Product.findOne({ slug: req.params.slug }).lean();
      if (!product) return errorResponse(res, 'Product not found', 404);
      return successResponse(res, product);
    }
    const product = mockProducts.find(p => p.slug === req.params.slug);
    if (!product) return errorResponse(res, 'Product not found', 404);
    return successResponse(res, product);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getFeaturedProducts = async (req, res) => {
  try {
    if (useDB()) {
      const products = await Product.find({ $or: [{ isBestseller: true }, { badge: 'Award Winner' }] }).sort({ displayOrder: 1 }).limit(8).lean();
      return successResponse(res, products);
    }
    const featured = mockProducts.filter(p => p.isBestseller || p.badge === 'Award Winner').slice(0, 8);
    return successResponse(res, featured);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getBestsellers = async (req, res) => {
  try {
    if (useDB()) {
      const products = await Product.find({ isBestseller: true }).sort({ displayOrder: 1 }).limit(12).lean();
      return successResponse(res, products);
    }
    const bestsellers = mockProducts.filter(p => p.isBestseller).slice(0, 12);
    return successResponse(res, bestsellers);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const getRelatedProducts = async (req, res) => {
  try {
    if (useDB()) {
      const product = await Product.findOne({ slug: req.params.slug }).lean();
      if (!product) return errorResponse(res, 'Product not found', 404);
      const related = await Product.find({ category: product.category, _id: { $ne: product._id } }).limit(4).lean();
      return successResponse(res, related);
    }
    const product = mockProducts.find(p => p.slug === req.params.slug);
    if (!product) return errorResponse(res, 'Product not found', 404);
    const related = mockProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    return successResponse(res, related);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const createProduct = async (req, res) => {
  try {
    if (useDB()) {
      const product = await Product.create(req.body);
      return successResponse(res, product, 'Product created', 201);
    }
    const product = { id: `SKU-${Date.now()}`, ...req.body };
    mockProducts.push(product);
    return successResponse(res, product, 'Product created', 201);
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const updateProduct = async (req, res) => {
  try {
    if (useDB()) {
      const product = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true }).lean();
      if (!product) return errorResponse(res, 'Product not found', 404);
      return successResponse(res, product, 'Product updated');
    }
    const idx = mockProducts.findIndex(p => p.id === req.params.id);
    if (idx === -1) return errorResponse(res, 'Product not found', 404);
    mockProducts[idx] = { ...mockProducts[idx], ...req.body };
    return successResponse(res, mockProducts[idx], 'Product updated');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const deleteProduct = async (req, res) => {
  try {
    if (useDB()) {
      const product = await Product.findOneAndDelete({ id: req.params.id });
      if (!product) return errorResponse(res, 'Product not found', 404);
      return successResponse(res, null, 'Product deleted');
    }
    const idx = mockProducts.findIndex(p => p.id === req.params.id);
    if (idx === -1) return errorResponse(res, 'Product not found', 404);
    mockProducts.splice(idx, 1);
    return successResponse(res, null, 'Product deleted');
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

module.exports = { getProducts, getProductBySlug, getFeaturedProducts, getBestsellers, getRelatedProducts, createProduct, updateProduct, deleteProduct };
