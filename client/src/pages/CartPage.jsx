import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';
import { FREE_SHIPPING_THRESHOLD } from '../utils/constants';

const CartPage = () => {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 149;
  const total = subtotal + shipping;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  if (!items.length) {
    return (
      <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center gap-6 px-4">
        <ShoppingBag size={48} className="text-champagne/30" />
        <div className="text-center">
          <p className="font-cormorant text-ivory text-3xl mb-2">Your bag is empty</p>
          <p className="font-jost text-stone text-sm">Add something beautiful to get started.</p>
        </div>
        <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px] mt-2">DISCOVER THE COLLECTION</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-cormorant text-ivory text-4xl md:text-5xl font-light mb-10 text-center"
        >
          Your Bag
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Free shipping progress */}
            <div className="bg-midnight border border-champagne/10 p-4 mb-6">
              {shipping === 0 ? (
                <p className="font-jost text-xs text-champagne text-center">✦ You have free shipping!</p>
              ) : (
                <p className="font-jost text-xs text-stone text-center mb-2">
                  Add <span className="text-ivory">{formatPrice(remaining)}</span> more for free shipping
                </p>
              )}
              <div className="h-0.5 bg-champagne/10 rounded-full overflow-hidden">
                <div className="h-full bg-champagne transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {items.map((item, i) => (
              <motion.div
                key={`${item.id}-${item.selectedShade?.name}`}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4 bg-midnight border border-champagne/10 p-4"
              >
                <Link to={`/product/${item.slug}`} className="w-20 h-20 shrink-0 overflow-hidden">
                  <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.slug}`}>
                    <p className="font-cormorant text-ivory text-base leading-tight hover:text-champagne transition-colors">{item.name}</p>
                  </Link>
                  {item.selectedShade && (
                    <p className="font-jost text-stone text-[10px] mt-0.5">{item.selectedShade.name}</p>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-champagne/15 h-8">
                      <button onClick={() => updateQuantity(item.id, item.selectedShade?.name, item.quantity - 1)} className="w-7 text-stone hover:text-ivory text-base">−</button>
                      <span className="w-7 text-center font-jost text-ivory text-xs">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.selectedShade?.name, item.quantity + 1)} className="w-7 text-stone hover:text-ivory text-base">+</button>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-cormorant text-champagne text-lg">{formatPrice(item.price * item.quantity)}</p>
                      <button
                        onClick={() => removeItem(item.id, item.selectedShade?.name)}
                        className="text-stone hover:text-ivory transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <button
              onClick={clearCart}
              className="font-jost text-[10px] tracking-wider text-stone hover:text-ivory transition-colors underline underline-offset-2"
            >
              Clear bag
            </button>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-midnight border border-champagne/10 p-6 sticky top-28">
              <p className="font-cormorant text-ivory text-xl mb-6">Order Summary</p>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between font-jost text-xs text-stone">
                  <span>Subtotal ({items.reduce((a, b) => a + b.quantity, 0)} items)</span>
                  <span className="text-ivory">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between font-jost text-xs text-stone">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-400' : 'text-ivory'}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
              </div>
              <div className="border-t border-champagne/10 pt-4 mb-6 flex justify-between">
                <span className="font-cormorant text-ivory text-lg">Total</span>
                <span className="font-cormorant text-champagne text-xl">{formatPrice(total)}</span>
              </div>

              <Link to="/checkout" className="block w-full btn-luxury btn-luxury-gold text-[10px] text-center py-3">
                PROCEED TO CHECKOUT
              </Link>

              <div className="mt-4 text-center">
                <Link to="/shop" className="font-jost text-[10px] text-stone hover:text-champagne transition-colors">
                  ← Continue Shopping
                </Link>
              </div>

              {/* Coupon */}
              <div className="mt-5 border-t border-champagne/10 pt-4">
                <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone mb-2">Promo Code</p>
                <div className="flex gap-2">
                  <input className="input-luxury flex-1 text-xs py-1.5" placeholder="Enter code" />
                  <button className="btn-luxury btn-luxury-outline text-[9px] px-3 py-1.5">APPLY</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
