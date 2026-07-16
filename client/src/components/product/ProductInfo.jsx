import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Share2, Shield, Truck, RotateCcw } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import StarRating from '../ui/StarRating';
import ShadeSelector from './ShadeSelector';
import { formatPrice, getDiscountPct } from '../../utils/formatPrice';

const TRUST = [
  { icon: Truck, text: 'Free shipping over ₹1,999' },
  { icon: Shield, text: '100% authentic, always' },
  { icon: RotateCcw, text: '30-day easy returns' },
];

const ProductInfo = ({ product }) => {
  const [selectedShade, setSelectedShade] = useState(product?.shades?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore(s => s.addItem);
  const { toggle, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product?.id);

  if (!product) return null;

  const activePrice = selectedSize?.price ?? product.price;
  const discount = getDiscountPct(product.price, product.compareAtPrice);

  const handleAdd = () => {
    addItem(product, qty, selectedShade, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div>
      {/* Breadcrumb sub-info */}
      <div className="flex items-center gap-2 mb-3">
        {product.badge && (
          <span className={`badge-luxury ${product.badge === 'bestseller' ? 'badge-bestseller' : product.badge === 'new' ? 'badge-new' : 'badge-limited'}`}>
            {product.badge === 'bestseller' ? 'Bestseller' : product.badge === 'new' ? 'New' : 'Limited Edition'}
          </span>
        )}
        <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne">{product.subcategory}</p>
      </div>

      <h1 className="font-cormorant text-ivory text-4xl md:text-5xl font-light leading-tight mb-3">{product.name}</h1>

      <div className="flex items-center gap-3 mb-4">
        <StarRating rating={product.rating} size={14} />
        <span className="font-jost text-stone text-xs">({product.reviewCount} reviews)</span>
      </div>

      <div className="flex items-baseline gap-4 mb-6">
        <span className="font-cormorant text-champagne text-3xl">{formatPrice(activePrice)}</span>
        {product.compareAtPrice && (
          <>
            <span className="font-jost text-stone text-sm line-through">{formatPrice(product.compareAtPrice)}</span>
            <span className="font-jost text-[10px] text-green-400 bg-green-400/10 px-2 py-0.5">{discount}% off</span>
          </>
        )}
      </div>

      <p className="font-jost text-stone text-sm leading-relaxed mb-6">{product.shortDescription}</p>

      {/* Shades */}
      <ShadeSelector shades={product.shades} selected={selectedShade} onChange={setSelectedShade} />

      {/* Sizes */}
      {product.sizes?.length > 1 && (
        <div className="mb-6">
          <p className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone mb-2">
            Size{selectedSize && <span className="text-ivory ml-2 normal-case">{selectedSize.label}</span>}
          </p>
          <div className="flex gap-2">
            {product.sizes.map(size => (
              <button
                key={size.label}
                onClick={() => setSelectedSize(size)}
                className={`font-jost text-xs px-3 py-1.5 border transition-colors ${
                  selectedSize?.label === size.label
                    ? 'border-champagne bg-champagne/10 text-champagne'
                    : 'border-champagne/20 text-ivory hover:border-champagne/60'
                }`}
              >
                {size.label} — {formatPrice(size.price)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Qty + Add */}
      <div className="flex gap-3 mb-6">
        <div className="flex items-center border border-champagne/20 h-12">
          <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 text-stone hover:text-ivory transition-colors text-lg">−</button>
          <span className="w-10 text-center font-jost text-ivory text-sm">{qty}</span>
          <button onClick={() => setQty(q => q + 1)} className="w-10 text-stone hover:text-ivory transition-colors text-lg">+</button>
        </div>

        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.98 }}
          className="flex-1 btn-luxury btn-luxury-gold text-[10px] h-12"
        >
          {added ? '✓ ADDED TO BAG' : 'ADD TO BAG'}
        </motion.button>

        <button
          onClick={() => toggle(product)}
          title="Add to Wishlist"
          className={`w-12 h-12 border flex items-center justify-center transition-all ${inWishlist ? 'border-champagne/60 text-champagne bg-champagne/5' : 'border-champagne/15 text-stone hover:border-champagne/50 hover:text-champagne'}`}
        >
          <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>

        <button
          onClick={handleShare}
          title="Share"
          className="w-12 h-12 border border-champagne/15 text-stone hover:border-champagne/40 hover:text-champagne flex items-center justify-center transition-all"
        >
          <Share2 size={15} />
        </button>
      </div>

      {/* Trust badges */}
      <div className="space-y-3 border-t border-champagne/10 pt-5">
        {TRUST.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-3">
            <Icon size={14} className="text-champagne shrink-0" />
            <span className="font-jost text-stone text-xs">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductInfo;
