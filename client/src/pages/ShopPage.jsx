import { useState, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import FilterSidebar from '../components/shop/FilterSidebar';
import FilterChips from '../components/shop/FilterChips';
import ProductGrid from '../components/shop/ProductGrid';
import SortDropdown from '../components/shop/SortDropdown';
import QuickViewModal from '../components/shop/QuickViewModal';

const CATEGORY_LABELS = {
  skincare: 'Skincare',
  makeup: 'Makeup',
  body: 'Body',
  fragrance: 'Fragrance',
  kits: 'Kits & Sets',
};

const INITIAL_FILTERS = { priceRange: null, skinType: [], concerns: [], badges: [], minRating: null };

const ShopPage = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('q') || '';

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sort, setSort] = useState('featured');
  const [mobileFilters, setMobileFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { data: allProducts, isLoading } = useProducts({ category, search });

  const filtered = useMemo(() => {
    if (!allProducts) return [];
    let arr = [...allProducts];

    if (filters.priceRange) arr = arr.filter(p => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max);
    if (filters.skinType?.length) arr = arr.filter(p => filters.skinType.some(s => p.skinType?.includes(s)));
    if (filters.concerns?.length) arr = arr.filter(p => filters.concerns.some(c => p.concerns?.includes(c)));
    if (filters.badges?.length) arr = arr.filter(p => filters.badges.includes(p.badge));
    if (filters.minRating) arr = arr.filter(p => p.rating >= filters.minRating);

    switch (sort) {
      case 'newest': arr.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'bestseller': arr.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)); break;
      case 'price_asc': arr.sort((a, b) => a.price - b.price); break;
      case 'price_desc': arr.sort((a, b) => b.price - a.price); break;
      case 'rating': arr.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }

    return arr;
  }, [allProducts, filters, sort]);

  const updateFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));
  const removeFilter = (key, val) => {
    if (Array.isArray(filters[key])) {
      setFilters(f => ({ ...f, [key]: f[key].filter(v => v !== val) }));
    } else {
      setFilters(f => ({ ...f, [key]: null }));
    }
  };
  const clearFilters = () => setFilters(INITIAL_FILTERS);

  const title = category ? (CATEGORY_LABELS[category] || category) : search ? `Results for "${search}"` : 'All Products';

  // Categories launching soon — skincare and kits are live
  const COMING_SOON = ['makeup', 'body', 'fragrance'];
  if (category && COMING_SOON.includes(category)) {
    return (
      <div className="min-h-screen bg-obsidian pt-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-24"
          >
            <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Shop</p>
            <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-6">{CATEGORY_LABELS[category] || 'Kits & Sets'}</h1>
            <div className="w-12 h-px bg-champagne/40 mx-auto mb-8" />
            <p className="font-cormorant text-champagne text-3xl md:text-4xl font-light italic mb-4">Coming Soon</p>
            <p className="font-jost text-stone text-sm max-w-md mx-auto leading-relaxed mb-10">
              We're crafting this collection with the same care as our skincare rituals.
              Follow us on Instagram to be the first to know when it launches.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/shop/skincare" className="btn-luxury btn-luxury-gold text-[10px] px-8">EXPLORE SKINCARE</Link>
              <a
                href="https://www.instagram.com/siriskin.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-jost text-[10px] tracking-[0.2em] uppercase text-champagne border-b border-champagne/40 pb-0.5 hover:border-champagne transition-colors"
              >
                @siriskin.in
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      {/* Header */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">
            {category ? 'Shop' : 'Discover'}
          </p>
          <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light">{title}</h1>
          {!isLoading && (
            <p className="font-jost text-stone text-xs mt-3">{filtered.length} products</p>
          )}
        </motion.div>

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setMobileFilters(true)}
            className="md:hidden flex items-center gap-2 font-jost text-[10px] tracking-[0.15em] uppercase text-stone border border-stone/20 px-4 h-8 hover:border-champagne/40"
          >
            <SlidersHorizontal size={12} />
            Filters
          </button>
          <FilterChips filters={filters} onRemove={removeFilter} />
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        <div className="flex gap-10">
          {/* Desktop Filter Sidebar */}
          <div className="hidden md:block">
            <FilterSidebar filters={filters} onChange={updateFilter} onClear={clearFilters} />
          </div>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid products={filtered} isLoading={isLoading} onQuickView={setQuickViewProduct} />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-obsidian/70" onClick={() => setMobileFilters(false)} />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="absolute left-0 top-0 bottom-0 w-72 bg-midnight border-r border-champagne/10 overflow-y-auto p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-cormorant text-ivory text-xl">Filters</span>
              <button onClick={() => setMobileFilters(false)}><X size={18} className="text-stone" /></button>
            </div>
            <FilterSidebar filters={filters} onChange={updateFilter} onClear={clearFilters} />
            <button
              onClick={() => setMobileFilters(false)}
              className="w-full btn-luxury btn-luxury-gold text-[10px] mt-6"
            >
              VIEW {filtered.length} PRODUCTS
            </button>
          </motion.div>
        </div>
      )}

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
};

export default ShopPage;
