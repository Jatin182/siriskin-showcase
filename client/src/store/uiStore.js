import { create } from 'zustand';

export const useUiStore = create((set) => ({
  cartOpen: false,
  searchOpen: false,
  loginModalOpen: false,
  registerModalOpen: false,
  mobileMenuOpen: false,

  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  toggleCart: () => set((s) => ({ cartOpen: !s.cartOpen })),

  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),

  openLoginModal: () => set({ loginModalOpen: true, registerModalOpen: false }),
  closeLoginModal: () => set({ loginModalOpen: false }),

  openRegisterModal: () => set({ registerModalOpen: true, loginModalOpen: false }),
  closeRegisterModal: () => set({ registerModalOpen: false }),

  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),

  closeAll: () => set({ cartOpen: false, searchOpen: false, loginModalOpen: false, registerModalOpen: false, mobileMenuOpen: false }),
}));
