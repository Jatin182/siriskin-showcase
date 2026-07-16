import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { formatPrice } from '../../utils/formatPrice';
import { FREE_SHIPPING_THRESHOLD } from '../../utils/constants';
import Button from '../ui/Button';
import GoldDivider from '../ui/GoldDivider';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();
  return (
    <div className="flex gap-3 py-4">
      <Link to={`/product/${item.product.slug}`} className="w-20 h-24 shrink-0 overflow-hidden bg-midnight/50">
        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
      </Link>
      <div className="flex-1 min-w-0">
        <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne/70 mb-0.5">{item.product.subcategory}</p>
        <Link to={`/product/${item.product.slug}`}>
          <p className="font-cormorant text-ivory text-base leading-tight line-clamp-2 hover:text-champagne transition-colors">{item.product.name}</p>
        </Link>
        {item.shade && <p className="font-jost text-stone text-[10px] mt-0.5">{item.shade.name}</p>}
        {item.size && <p className="font-jost text-stone text-[10px]">{item.size.label}</p>}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2 border border-champagne/15">
            <button onClick={() => updateQuantity(item.key, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center text-stone hover:text-champagne transition-colors">
              <Minus size={10} />
            </button>
            <span className="font-jost text-ivory text-xs w-4 text-center">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.key, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center text-stone hover:text-champagne transition-colors">
              <Plus size={10} />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-cormorant text-champagne font-semibold text-base">{formatPrice(item.price * item.quantity)}</span>
            <button onClick={() => removeItem(item.key)} className="text-stone/50 hover:text-red-400 transition-colors">
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartDrawer = () => {
  const { cartOpen, closeCart, openLoginModal } = useUiStore();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const subtotal = getSubtotal();
  const toFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      closeCart();
      openLoginModal();
      toast('Sign in to place your order ✦', { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } });
      return;
    }
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-obsidian/60 backdrop-blur-sm z-[200]"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="cart-drawer z-[210] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-champagne/10">
              <div className="flex items-center gap-2">
                <ShoppingBag size={16} className="text-champagne" />
                <h2 className="font-cormorant text-xl text-ivory font-light tracking-wide">
                  MY BAG {items.length > 0 && <span className="text-champagne">({items.length})</span>}
                </h2>
              </div>
              <button onClick={closeCart} className="text-stone hover:text-champagne transition-colors">
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-5 px-6">
                <ShoppingBag size={40} className="text-stone/30" strokeWidth={1} />
                <p className="font-cormorant text-2xl text-stone font-light">Your bag is empty</p>
                <Button variant="outline" onClick={closeCart} as={Link} to="/shop">
                  EXPLORE PRODUCTS
                </Button>
              </div>
            ) : (
              <>
                {/* Free shipping bar */}
                {toFreeShipping > 0 && (
                  <div className="px-6 py-3 bg-champagne/5 border-b border-champagne/10">
                    <p className="font-jost text-[10px] text-stone tracking-wide mb-1.5">
                      Add <span className="text-champagne font-500">{formatPrice(toFreeShipping)}</span> more for free shipping
                    </p>
                    <div className="progress-bar">
                      <div className="progress-bar-fill" style={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }} />
                    </div>
                  </div>
                )}

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 divide-y divide-champagne/5">
                  {items.map(item => <CartItem key={item.key} item={item} />)}
                </div>

                {/* Summary */}
                <div className="px-6 pb-6 pt-4 border-t border-champagne/10 space-y-4">
                  <div className="flex justify-between font-jost text-sm">
                    <span className="text-stone tracking-wide">Subtotal</span>
                    <span className="text-ivory">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-jost text-sm">
                    <span className="text-stone tracking-wide">Shipping</span>
                    <span className={subtotal >= FREE_SHIPPING_THRESHOLD ? 'text-champagne' : 'text-ivory'}>
                      {subtotal >= FREE_SHIPPING_THRESHOLD ? 'FREE' : formatPrice(99)}
                    </span>
                  </div>
                  <GoldDivider />
                  <div className="flex justify-between">
                    <span className="font-cormorant text-xl text-ivory">Total</span>
                    <span className="font-cormorant text-xl text-champagne font-semibold">{formatPrice(subtotal + (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99))}</span>
                  </div>
                  <Button variant="gold" size="lg" className="w-full" onClick={handleCheckout}>
                    CHECKOUT NOW
                  </Button>
                  <button onClick={closeCart} className="w-full text-center font-jost text-[10px] tracking-[0.18em] uppercase text-stone hover:text-champagne transition-colors py-1">
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
