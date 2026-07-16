import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlistStore } from '../../store/wishlistStore';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/formatPrice';

const WishlistPage = () => {
  const { items, toggle } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);

  if (!items.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <Heart size={40} className="text-champagne/30 mb-4" />
        <p className="font-cormorant text-ivory text-2xl mb-2">Your wishlist is empty</p>
        <p className="font-jost text-stone text-sm mb-6">Save your favourite products here.</p>
        <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px]">DISCOVER PRODUCTS</Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
            className="bg-midnight border border-champagne/10 group"
          >
            <div className="relative overflow-hidden aspect-square warm-overlay">
              <Link to={`/product/${product.slug}`}>
                <img src={product.images?.[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
              <button
                onClick={() => toggle(product)}
                className="absolute top-2 right-2 w-7 h-7 bg-midnight/80 flex items-center justify-center text-champagne"
              >
                <Heart size={13} fill="currentColor" />
              </button>
            </div>
            <div className="p-3">
              <Link to={`/product/${product.slug}`}>
                <p className="font-cormorant text-ivory text-sm hover:text-champagne transition-colors">{product.name}</p>
              </Link>
              <p className="font-cormorant text-champagne text-base mt-1">{formatPrice(product.price)}</p>
              <button
                onClick={() => { addItem(product); toggle(product); }}
                className="w-full btn-luxury btn-luxury-gold text-[9px] h-8 mt-3"
              >
                ADD TO BAG
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WishlistPage;
