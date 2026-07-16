import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggle: (product) => {
        const { items } = get();
        const exists = items.find(i => i.id === product.id);
        if (exists) {
          set({ items: items.filter(i => i.id !== product.id) });
          toast('Removed from wishlist', { icon: '♡', style: { background: '#12101A', color: '#FAF7F2', border: '1px solid rgba(201,169,110,0.2)' } });
        } else {
          set({ items: [...items, product] });
          toast('Added to wishlist', { icon: '♥', style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } });
        }
      },

      isWishlisted: (productId) => get().items.some(i => i.id === productId),
      isInWishlist: (productId) => get().items.some(i => i.id === productId),

      clear: () => set({ items: [] }),

      getCount: () => get().items.length,
    }),
    { name: 'siriskin-wishlist' }
  )
);
