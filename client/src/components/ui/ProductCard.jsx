import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import Badge from './Badge';
import StarRating from './StarRating';
import { formatPrice, formatDiscount } from '../../utils/formatPrice';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useUiStore } from '../../store/uiStore';
import { cn } from '../../utils/cn';

const ProductCard = memo(({ product, onQuickView }) => {
  const [added, setAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const addItem = useCartStore(s => s.addItem);
  const { toggle, isWishlisted } = useWishlistStore();
  const openCart = useUiStore(s => s.openCart);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const discount = formatDiscount(product.price, product.compareAtPrice);

  return (
    <motion.div
      className="product-card group"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image */}
        <div className="relative aspect-product overflow-hidden bg-midnight warm-overlay">
          {!imgLoaded && <div className="absolute inset-0 skeleton" />}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={cn(
              'w-full h-full object-cover transition-transform duration-700 group-hover:scale-105',
              imgLoaded ? 'opacity-100' : 'opacity-0'
            )}
          />
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 z-10">
              <Badge label={product.badge} />
            </div>
          )}
          {/* Discount */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 z-10 bg-champagne text-obsidian text-[9px] font-jost font-500 tracking-wider px-2 py-0.5">
              -{discount}%
            </div>
          )}
          {/* Actions overlay */}
          <div className="absolute inset-0 flex items-end justify-center pb-4 gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <motion.button
              onClick={handleQuickView}
              aria-label="Quick view"
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 flex items-center justify-center bg-obsidian/90 border border-champagne/30 text-champagne hover:bg-champagne hover:text-obsidian transition-all"
            >
              <Eye size={14} />
            </motion.button>
          </div>
          {/* Wishlist */}
          <motion.button
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            whileTap={{ scale: 0.8 }}
            className={cn(
              'absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-all duration-200 z-10',
              discount > 0 ? 'top-10 mt-1' : 'top-3',
              wishlisted ? 'text-blush-deep' : 'text-stone hover:text-blush'
            )}
          >
            <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
          </motion.button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-champagne/70 mb-1">{product.subcategory}</p>
          <h3 className="font-cormorant text-ivory text-lg leading-tight mb-1 line-clamp-2 group-hover:text-champagne-light transition-colors">
            {product.name}
          </h3>
          <p className="font-jost text-stone text-xs leading-relaxed line-clamp-2 mb-3">{product.shortDescription}</p>

          <div className="flex items-center gap-2 mb-3">
            <StarRating rating={product.rating} count={product.reviewCount} size={12} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-cormorant text-champagne text-xl font-semibold">{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className="font-jost text-stone text-xs line-through">{formatPrice(product.compareAtPrice)}</span>
              )}
            </div>
            <motion.button
              onClick={handleAdd}
              aria-label="Add to bag"
              whileTap={{ scale: 0.9 }}
              className={cn(
                'w-9 h-9 flex items-center justify-center border transition-all duration-300',
                added
                  ? 'bg-champagne border-champagne text-obsidian'
                  : 'bg-transparent border-champagne/30 text-champagne hover:bg-champagne/10 hover:border-champagne'
              )}
            >
              {added ? (
                <motion.span
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="text-xs font-bold"
                >✓</motion.span>
              ) : (
                <ShoppingBag size={14} />
              )}
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
