import { useCartStore } from '../store/cartStore';
import { useUiStore } from '../store/uiStore';

export const useCart = () => {
  const store = useCartStore();
  const { openCart } = useUiStore();

  const addToCart = (product, quantity, shade, size) => {
    store.addItem(product, quantity, shade, size);
    openCart();
  };

  return { ...store, addToCart };
};
