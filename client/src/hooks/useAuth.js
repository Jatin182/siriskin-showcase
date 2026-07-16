import { useAuthStore } from '../store/authStore';
import { useUiStore } from '../store/uiStore';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, login, register, logout, updateUser } = useAuthStore();
  const { openLoginModal } = useUiStore();

  const requireAuth = (callback) => {
    if (!isAuthenticated) { openLoginModal(); return; }
    callback();
  };

  return { user, isAuthenticated, isLoading, login, register, logout, updateUser, requireAuth };
};
