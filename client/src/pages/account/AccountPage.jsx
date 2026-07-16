import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, ShoppingBag, Heart, LogOut, Gift } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const NAV = [
  { to: '/account', label: 'Profile', icon: User, exact: true },
  { to: '/account/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/rewards', label: 'Rewards', icon: Gift },
];

const AccountPage = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  if (!user) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-2">Account</p>
          <h1 className="font-cormorant text-ivory text-4xl font-light">
            Welcome, {user.name?.split(' ')[0]}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-1">
              {NAV.map(({ to, label, icon: Icon, exact }) => {
                const active = exact ? location.pathname === to : location.pathname.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-3 px-4 py-3 font-jost text-xs tracking-wider transition-all ${active ? 'text-champagne bg-champagne/5 border-l-2 border-champagne' : 'text-stone hover:text-ivory border-l-2 border-transparent'}`}
                  >
                    <Icon size={14} />
                    {label}
                  </Link>
                );
              })}
              <button
                onClick={logout}
                className="flex items-center gap-3 px-4 py-3 font-jost text-xs tracking-wider text-stone hover:text-ivory transition-all border-l-2 border-transparent w-full"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
