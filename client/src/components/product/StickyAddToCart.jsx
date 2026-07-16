import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/formatPrice';

const StickyAddToCart = ({ product, selectedShade }) => {
  const [visible, setVisible] = useState(false);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore(s => s.addItem);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleAdd = () => {
    addItem(product, 1, selectedShade, product?.sizes?.[0] || null);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-midnight/95 backdrop-blur border-t border-champagne/15 px-4 py-3 flex items-center gap-4"
        >
          <img src={product?.images?.[0]} alt="" className="w-10 h-10 object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-cormorant text-ivory text-sm truncate">{product?.name}</p>
            <p className="font-jost text-champagne text-xs">{formatPrice(product?.price)}</p>
          </div>
          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.97 }}
            className="btn-luxury btn-luxury-gold text-[10px] px-6 h-9 shrink-0"
          >
            {added ? '✓ ADDED' : 'ADD TO BAG'}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyAddToCart;
