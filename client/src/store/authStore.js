import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';
import { useCartStore } from './cartStore';
import { useWishlistStore } from './wishlistStore';

const TOAST_STYLE = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const SERVER_DOWN_MSG = 'Unable to reach the server. Please try again later.';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await authService.login({ email, password });
          const { user, accessToken, refreshToken } = res.data.data;
          localStorage.setItem('siriskin_access_token', accessToken);
          localStorage.setItem('siriskin_refresh_token', refreshToken);
          set({ user, isAuthenticated: true, isLoading: false });
          // Restore this user's saved cart
          const saved = localStorage.getItem(`siriskin-cart-${user.id}`);
          if (saved) { try { useCartStore.getState().restoreCart(JSON.parse(saved)); localStorage.removeItem(`siriskin-cart-${user.id}`); } catch {} }
          toast.success(`Welcome back, ${user.name.split(' ')[0]}!`, TOAST_STYLE);
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          // 403 = registered but email not verified yet
          if (err.response?.status === 403) {
            return { success: false, requiresVerification: true, email, message: err.response.data.message };
          }
          // Network / server down
          if (!err.response || err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
            return { success: false, message: SERVER_DOWN_MSG };
          }
          return { success: false, message: err.response?.data?.message || 'Invalid email or password' };
        }
      },

      register: async (data) => {
        set({ isLoading: true });
        try {
          const res = await authService.register(data);
          set({ isLoading: false });
          if (res.data.data?.requiresVerification) {
            return {
              success: true,
              requiresVerification: true,
              email: res.data.data.email,
              emailSent: res.data.data.emailSent,
              devOtp: res.data.data.devOtp,
            };
          }
          // Mock/dev mode returns tokens directly
          const { user, accessToken, refreshToken } = res.data.data;
          localStorage.setItem('siriskin_access_token', accessToken);
          localStorage.setItem('siriskin_refresh_token', refreshToken);
          set({ user, isAuthenticated: true });
          toast.success('Welcome to SIRISKIN!', TOAST_STYLE);
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          if (!err.response || err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
            return { success: false, message: SERVER_DOWN_MSG };
          }
          return { success: false, message: err.response?.data?.message || 'Registration failed' };
        }
      },

      verifyEmail: async (email, otp) => {
        set({ isLoading: true });
        try {
          const res = await authService.verifyEmail({ email, otp });
          const { user, accessToken, refreshToken } = res.data.data;
          localStorage.setItem('siriskin_access_token', accessToken);
          localStorage.setItem('siriskin_refresh_token', refreshToken);
          set({ user, isAuthenticated: true, isLoading: false });
          // New user — no saved cart to restore, but handle it anyway
          const saved = localStorage.getItem(`siriskin-cart-${user.id}`);
          if (saved) { try { useCartStore.getState().restoreCart(JSON.parse(saved)); localStorage.removeItem(`siriskin-cart-${user.id}`); } catch {} }
          toast.success(`Welcome to SIRISKIN, ${user.name.split(' ')[0]}!`, TOAST_STYLE);
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          if (!err.response || err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
            return { success: false, message: SERVER_DOWN_MSG };
          }
          return { success: false, message: err.response?.data?.message || 'Verification failed' };
        }
      },

      googleLogin: async (credential) => {
        set({ isLoading: true });
        try {
          const res = await authService.googleAuth({ credential });
          const { user, accessToken, refreshToken } = res.data.data;
          localStorage.setItem('siriskin_access_token', accessToken);
          localStorage.setItem('siriskin_refresh_token', refreshToken);
          set({ user, isAuthenticated: true, isLoading: false });
          const saved = localStorage.getItem(`siriskin-cart-${user.id}`);
          if (saved) { try { useCartStore.getState().restoreCart(JSON.parse(saved)); localStorage.removeItem(`siriskin-cart-${user.id}`); } catch {} }
          toast.success(`Welcome, ${user.name.split(' ')[0]}!`, TOAST_STYLE);
          return { success: true };
        } catch (err) {
          set({ isLoading: false });
          if (!err.response || err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
            toast.error(SERVER_DOWN_MSG);
          } else {
            toast.error(err.response?.data?.message || 'Google sign-in failed');
          }
          return { success: false };
        }
      },

      logout: async () => {
        const refreshToken = localStorage.getItem('siriskin_refresh_token');
        try { await authService.logout(refreshToken); } catch {}
        localStorage.removeItem('siriskin_access_token');
        localStorage.removeItem('siriskin_refresh_token');
        // Save this user's cart before clearing, so it restores on next login
        const { user } = get();
        const cartItems = useCartStore.getState().items;
        if (user?.id && cartItems.length > 0) {
          localStorage.setItem(`siriskin-cart-${user.id}`, JSON.stringify(cartItems));
        }
        useCartStore.getState().clearCart();
        useWishlistStore.getState().clear();
        set({ user: null, isAuthenticated: false });
        toast('Goodbye! See you soon.', { style: { background: '#12101A', color: '#FAF7F2', border: '1px solid rgba(201,169,110,0.2)' } });
      },

      updateUser: (userData) => set({ user: { ...get().user, ...userData } }),

      refreshProfile: async () => {
        try {
          const res = await authService.getProfile();
          set({ user: res.data.data });
        } catch {}
      },
    }),
    {
      name: 'siriskin-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
