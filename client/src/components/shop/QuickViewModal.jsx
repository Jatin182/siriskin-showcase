import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import StarRating from '../ui/StarRating';
import { formatPrice } from '../../utils/formatPrice';

const QuickViewModal = ({ product, onClose }) => {
  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] || null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore(s => s.addItem);
  const { toggle, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product?.id);

  if (!product) return null;

  const handleAdd = () => {
    addItem(product, qty, selectedShade, product.sizes?.[0] || null);
    setAdded(true);
    setTimeout(() => { setAdded(false); onClose(); }, 1200);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-[200] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-midnight border border-champagne/15 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-square warm-overlay overflow-hidden">
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className={`absolute top-3 left-3 badge-luxury ${product.badge === 'bestseller' ? 'badge-bestseller' : product.badge === 'new' ? 'badge-new' : 'badge-limited'}`}>
                  {product.badge === 'bestseller' ? 'Bestseller' : product.badge === 'new' ? 'New' : 'Limited'}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="p-6 md:p-8 flex flex-col">
              <button
                onClick={onClose}
                className="self-end text-stone hover:text-ivory transition-colors mb-4"
              >
                <X size={18} />
              </button>

              <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-champagne mb-1">{product.subcategory}</p>
              <h3 className="font-cormorant text-ivory text-2xl font-light mb-2">{product.name}</h3>

              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={product.rating} size={12} />
                <span className="font-jost text-stone text-[10px]">({product.reviewCount})</span>
              </div>

              <div className="flex items-baseline gap-3 mb-4">
                <span className="font-cormorant text-champagne text-2xl">{formatPrice(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="font-jost text-stone text-sm line-through">{formatPrice(product.compareAtPrice)}</span>
                )}
              </div>

              <p className="font-jost text-stone text-xs leading-relaxed mb-5">{product.shortDescription}</p>

              {product.shades?.length > 0 && (
                <div className="mb-5">
                  <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone mb-2">
                    Shade: <span className="text-ivory">{selectedShade?.name}</span>
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {product.shades.map(shade => (
                      <button
                        key={shade.name}
                        onClick={() => setSelectedShade(shade)}
                        title={shade.name}
                        className={`w-6 h-6 rounded-full border-2 transition-all ${selectedShade?.name === shade.name ? 'border-champagne scale-110' : 'border-transparent hover:border-champagne/50'}`}
                        style={{ background: shade.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-auto">
                <div className="flex items-center border border-champagne/20 h-10">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 text-stone hover:text-ivory transition-colors font-light text-lg">−</button>
                  <span className="w-8 text-center font-jost text-ivory text-xs">{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} className="w-8 text-stone hover:text-ivory transition-colors font-light text-lg">+</button>
                </div>

                <motion.button
                  onClick={handleAdd}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 btn-luxury btn-luxury-gold text-[10px] h-10 whitespace-nowrap px-2"
                >
                  {added ? '✓ ADDED' : 'ADD TO BAG'}
                </motion.button>

                <button
                  onClick={() => toggle(product)}
                  className={`w-10 h-10 border flex items-center justify-center transition-colors ${inWishlist ? 'border-champagne/60 text-champagne' : 'border-champagne/20 text-stone hover:border-champagne/50 hover:text-champagne'}`}
                >
                  <Heart size={15} fill={inWishlist ? 'currentColor' : 'none'} />
                </button>
              </div>

              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="font-jost text-[10px] tracking-[0.15em] uppercase text-champagne/70 hover:text-champagne transition-colors mt-4 text-center border-b border-champagne/20 pb-0.5 self-start mx-auto"
              >
                View Full Details →
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
