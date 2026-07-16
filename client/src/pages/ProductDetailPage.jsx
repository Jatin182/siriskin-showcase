import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import ProductImageGallery from '../components/product/ProductImageGallery';
import ProductInfo from '../components/product/ProductInfo';
import IngredientAccordion from '../components/product/IngredientAccordion';
import ReviewsSection from '../components/product/ReviewsSection';
import RelatedProducts from '../components/product/RelatedProducts';
import StickyAddToCart from '../components/product/StickyAddToCart';
import QuickViewModal from '../components/shop/QuickViewModal';

// Old product URLs → current slugs (kept so old links, carts and wishlists still work)
const LEGACY_SLUGS = {
  'barrier-repair-rich-moisturizer': 'skin-restore-cream',
  'golden-glow-vitamin-c-serum': 'nourishing-face-oil',
  'rose-micellar-cleansing-water': 'skin-purifying-bar',
};

const ProductDetailPage = () => {
  const { slug } = useParams();
  const { data: product, isLoading, isError } = useProduct(LEGACY_SLUGS[slug] ? undefined : slug);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (LEGACY_SLUGS[slug]) return <Navigate to={`/product/${LEGACY_SLUGS[slug]}`} replace />;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-obsidian pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border border-champagne/30 border-t-champagne rounded-full animate-spin mx-auto mb-4" />
          <p className="font-jost text-stone text-xs tracking-widest uppercase">Loading</p>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center gap-4">
        <p className="font-cormorant text-ivory text-3xl">Product not found</p>
        <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px]">BROWSE ALL PRODUCTS</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-8 text-stone font-jost text-[10px] tracking-wider">
          <Link to="/" className="hover:text-champagne transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-champagne transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <Link to={`/shop/${product.category}`} className="hover:text-champagne transition-colors capitalize">{product.category}</Link>
          <ChevronRight size={10} />
          <span className="text-ivory truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ProductImageGallery images={product.images} name={product.name} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ProductInfo product={product} />
            <IngredientAccordion product={product} />
          </motion.div>
        </div>

        {/* Reviews */}
        <ReviewsSection product={product} />

        {/* Related */}
        <RelatedProducts
          slug={product.slug}
          category={product.category}
          onQuickView={setQuickViewProduct}
        />
      </div>

      <StickyAddToCart product={product} />

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
};

export default ProductDetailPage;
