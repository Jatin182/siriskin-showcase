import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ui/ProductCard';
import { SkeletonGrid } from '../components/ui/SkeletonCard';
import QuickViewModal from '../components/shop/QuickViewModal';

const GiftGuidePage = () => {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const { data: products, isLoading } = useProducts({ category: 'skincare' });

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      {/* Hero */}
      <div className="text-center py-16 px-6 border-b border-champagne/10">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
          <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Gifting</p>
          <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">The Gift Guide</h1>
          <p className="font-jost text-stone text-sm max-w-lg mx-auto">
            Give the gift of a ritual. Every SIRISKIN product arrives in our signature black box with a hand-tied ribbon.
          </p>
        </motion.div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-16">
        {/* Gift the ritual — real products */}
        <div className="mb-16">
          <h2 className="font-cormorant text-ivory text-3xl font-light text-center mb-3">Gift a Ritual Essential</h2>
          <p className="font-jost text-stone text-xs text-center mb-10 max-w-md mx-auto">
            Our skincare essentials — each one arrives gift-ready.
          </p>
          {isLoading ? (
            <SkeletonGrid count={3} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {(products || []).map((product, i) => (
                <motion.div key={product.id || product.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Curated set — The Complete Ritual Kit */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 border border-champagne/10 bg-midnight mb-16 overflow-hidden"
        >
          <div className="aspect-square md:aspect-auto warm-overlay overflow-hidden">
            <img src="/images/products/barrier-repair-jar.jpg" alt="SIRISKIN Complete Ritual Kit" className="w-full h-full object-cover" />
          </div>
          <div className="p-10 flex flex-col justify-center">
            <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">The Signature Gift</p>
            <p className="font-cormorant text-ivory text-3xl font-light mb-2">The Complete Ritual Kit</p>
            <p className="font-cormorant text-champagne text-xl mb-4">₹4,999 <span className="font-jost text-stone text-xs line-through ml-2">₹5,697</span></p>
            <p className="font-jost text-stone text-sm leading-relaxed mb-8">
              All three SIRISKIN essentials — Purifying Bar, Nourishing Face Oil and Skin Restore Cream —
              in the signature black box with a hand-tied ribbon. The complete ritual, ready to gift.
            </p>
            <Link to="/product/complete-ritual-kit" className="btn-luxury btn-luxury-gold text-[10px] px-8 self-start">SHOP THE KIT</Link>
          </div>
        </motion.div>

        {/* Gift wrapping note */}
        <div className="bg-midnight border border-champagne/10 p-8 text-center">
          <p className="font-cormorant text-champagne text-2xl mb-3">✦ Complimentary Gift Wrapping</p>
          <p className="font-jost text-stone text-sm max-w-md mx-auto">
            Every SIRISKIN order is gift-wrapped at no extra cost. Add a personal message at checkout.
          </p>
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
};

export default GiftGuidePage;
