import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/productService';
import STATIC_PRODUCTS from '../data/products.js';

// Filter helper — mirrors server-side logic for offline fallback
const filterProducts = (products, params = {}) => {
  let arr = [...products];
  const { category, search, badge, skinType, limit } = params;

  if (category) arr = arr.filter(p => p.category === category.toLowerCase());
  if (badge) arr = arr.filter(p => p.badge?.toLowerCase() === badge.toLowerCase());
  if (skinType && skinType !== 'all') arr = arr.filter(p => p.skinType?.includes(skinType));
  if (search) {
    const q = search.toLowerCase();
    arr = arr.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription?.toLowerCase().includes(q) ||
      p.tags?.some(t => t.includes(q))
    );
  }
  return limit ? arr.slice(0, parseInt(limit)) : arr;
};

const tryApi = async (apiFn, fallback) => {
  try {
    return await apiFn();
  } catch (err) {
    // Use static data when backend is unreachable
    if (!err.response || err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
      return fallback;
    }
    throw err;
  }
};

export const useProducts = (params) =>
  useQuery({
    queryKey: ['products', params],
    queryFn: () => tryApi(
      () => productService.getProducts(params).then(r => r.data.data),
      filterProducts(STATIC_PRODUCTS, params)
    ),
    staleTime: 2 * 60 * 1000,
  });

export const useProduct = (slug) =>
  useQuery({
    queryKey: ['product', slug],
    queryFn: () => tryApi(
      () => productService.getProductBySlug(slug).then(r => r.data.data),
      STATIC_PRODUCTS.find(p => p.slug === slug) || null
    ),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });

export const useFeatured = () =>
  useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => tryApi(
      () => productService.getFeatured().then(r => r.data.data),
      STATIC_PRODUCTS.filter(p => p.isBestseller).slice(0, 8)
    ),
    staleTime: 5 * 60 * 1000,
  });

export const useBestsellers = () =>
  useQuery({
    queryKey: ['products', 'bestsellers'],
    queryFn: () => tryApi(
      () => productService.getBestsellers().then(r => r.data.data),
      STATIC_PRODUCTS.filter(p => p.isBestseller).slice(0, 12)
    ),
    staleTime: 5 * 60 * 1000,
  });

export const useRelated = (slug) =>
  useQuery({
    queryKey: ['products', 'related', slug],
    queryFn: () => tryApi(
      () => productService.getRelated(slug).then(r => r.data.data),
      (() => {
        const product = STATIC_PRODUCTS.find(p => p.slug === slug);
        return STATIC_PRODUCTS
          .filter(p => p.slug !== slug && p.category === product?.category)
          .slice(0, 4);
      })()
    ),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });

export const useReviews = (productId, params) =>
  useQuery({
    queryKey: ['reviews', productId, params],
    queryFn: () => productService.getReviews(productId, params).then(r => r.data),
    enabled: !!productId,
    staleTime: 2 * 60 * 1000,
    retry: 0,
  });
