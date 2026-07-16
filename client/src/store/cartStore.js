import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1, shade = null, size = null) => {
        const { items } = get();
        const key = `${product.id}-${shade?.name || 'none'}-${size?.label || 'none'}`;
        const existing = items.find(i => i.key === key);
        if (existing) {
          set({ items: items.map(i => i.key === key ? { ...i, quantity: i.quantity + quantity } : i) });
        } else {
          set({ items: [...items, { key, product, quantity, shade, size, price: size?.price || product.price }] });
        }
        toast.success(`${product.name} added to bag`, { style: { background: '#12101A', color: '#FAF7F2', border: '1px solid rgba(201,169,110,0.2)' } });
      },

      removeItem: (key) => {
        set({ items: get().items.filter(i => i.key !== key) });
      },

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) { get().removeItem(key); return; }
        set({ items: get().items.map(i => i.key === key ? { ...i, quantity } : i) });
      },

      clearCart: () => set({ items: [] }),

      restoreCart: (items) => set({ items }),

      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'siriskin-cart' }
  )
);
