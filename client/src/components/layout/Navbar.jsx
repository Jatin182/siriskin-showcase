import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, ChevronDown, X, Menu } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';
import { useUiStore } from '../../store/uiStore';
import { ANNOUNCEMENT_MESSAGES } from '../../utils/constants';
import MobileMenu from './MobileMenu';

const MEGA_MENU = {
  SKINCARE: {
    cols: ['Cleansers', 'Face Oils', 'Moisturizers', 'Discover'],
    links: [
      [{ label: 'SIRISKIN Skin Purifying Bar', to: '/product/skin-purifying-bar' }],
      [{ label: 'SIRISKIN Nourishing Face Oil', to: '/product/nourishing-face-oil' }],
      [{ label: 'SIRISKIN Skin Restore Cream', to: '/product/skin-restore-cream' }],
      [
        { label: 'The Complete Ritual Kit', to: '/product/complete-ritual-kit' },
        { label: 'Shop All Skincare', to: '/shop/skincare' },
        { label: 'Take the Skin Quiz', to: '/quiz' },
        { label: 'Gift Guide', to: '/gifts' },
      ],
    ],
    featured: { name: 'SIRISKIN Skin Restore Cream', slug: 'skin-restore-cream', image: '/images/products/barrier-repair-jar.jpg' },
  },
};

const AnnouncementBar = () => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % ANNOUNCEMENT_MESSAGES.length), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="bg-champagne py-2 px-4 text-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="font-jost text-[10px] tracking-[0.2em] uppercase text-obsidian font-medium"
        >
          {ANNOUNCEMENT_MESSAGES[idx]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const megaTimer = useRef(null);
  const navigate = useNavigate();

  const itemCount = useCartStore(s => s.getItemCount());
  const wishCount = useWishlistStore(s => s.getCount());
  const { user, isAuthenticated } = useAuthStore();
  const { openCart, openSearch, openLoginModal, toggleMobileMenu } = useUiStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMegaEnter = (key) => {
    clearTimeout(megaTimer.current);
    setActiveMega(key);
  };
  const handleMegaLeave = () => {
    megaTimer.current = setTimeout(() => setActiveMega(null), 150);
  };

  const navCategories = [
    { key: 'SKINCARE', path: '/shop/skincare' },
    { key: 'MAKEUP', path: '/shop/makeup' },
    { key: 'BODY', path: '/shop/body', label: 'BODY & FRAGRANCE' },
    { key: 'KITS', path: '/shop/kits' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100]">
      <AnnouncementBar />
      <nav
        className={`transition-all duration-500 ${scrolled ? 'bg-obsidian/90 backdrop-blur-xl border-b border-champagne/10 shadow-luxury' : 'bg-obsidian'}`}
      >
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile hamburger */}
            <button
              onClick={toggleMobileMenu}
              aria-label="Menu"
              className="md:hidden text-champagne w-10 h-10 flex items-center justify-center"
            >
              <Menu size={20} />
            </button>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {navCategories.map(({ key, path, label }) => (
                <div key={key} onMouseEnter={() => handleMegaEnter(key)} onMouseLeave={handleMegaLeave} className="relative py-6">
                  <NavLink
                    to={path}
                    className={({ isActive }) =>
                      `font-jost text-[10px] tracking-[0.22em] uppercase transition-colors flex items-center gap-1 ${isActive ? 'text-champagne' : 'text-ivory/80 hover:text-champagne'}`
                    }
                  >
                    {label || key}
                    {MEGA_MENU[key] && <ChevronDown size={10} className={`transition-transform ${activeMega === key ? 'rotate-180' : ''}`} />}
                  </NavLink>
                </div>
              ))}
              <NavLink to="/about" className={({ isActive }) => `font-jost text-[10px] tracking-[0.22em] uppercase transition-colors ${isActive ? 'text-champagne' : 'text-ivory/80 hover:text-champagne'}`}>
                ABOUT
              </NavLink>
              <NavLink to="/rewards" className={({ isActive }) => `font-jost text-[10px] tracking-[0.22em] uppercase transition-colors ${isActive ? 'text-champagne' : 'text-ivory/80 hover:text-champagne'}`}>
                REWARDS
              </NavLink>
            </div>

            {/* Logo — centered on mobile, static on desktop */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
              <span className="font-cormorant text-[22px] md:text-3xl tracking-[5px] md:tracking-[8px] text-champagne font-light select-none">SIRISKIN</span>
            </Link>

            {/* Right icons */}
            <div className="flex items-center gap-0.5 md:gap-3">
              {/* Search — visible on all sizes */}
              <button onClick={openSearch} aria-label="Search" className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-ivory/80 hover:text-champagne transition-colors">
                <Search size={17} />
              </button>

              {/* Wishlist — hidden on mobile to prevent logo overlap */}
              <Link to="/account/wishlist" aria-label={`Wishlist (${wishCount})`} className="relative hidden md:flex w-10 h-10 items-center justify-center text-ivory/80 hover:text-champagne transition-colors">
                <Heart size={17} />
                {wishCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-champagne text-obsidian text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishCount > 9 ? '9+' : wishCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button onClick={openCart} aria-label={`Cart (${itemCount})`} className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-ivory/80 hover:text-champagne transition-colors">
                <ShoppingBag size={17} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-champagne text-obsidian text-[9px] font-bold rounded-full flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </button>

              {/* Account */}
              <button
                onClick={() => isAuthenticated ? navigate('/account') : openLoginModal()}
                aria-label="Account"
                className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-ivory/80 hover:text-champagne transition-colors"
              >
                {isAuthenticated && user ? (
                  <div className="w-7 h-7 rounded-full bg-champagne/20 border border-champagne/40 flex items-center justify-center text-champagne text-[10px] font-jost uppercase">
                    {user.name[0]}
                  </div>
                ) : (
                  <User size={17} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMega && MEGA_MENU[activeMega] && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mega-menu"
              onMouseEnter={() => handleMegaEnter(activeMega)}
              onMouseLeave={handleMegaLeave}
            >
              <div className="max-w-screen-xl mx-auto px-8 py-10 grid grid-cols-5 gap-8">
                {MEGA_MENU[activeMega].cols.map((col, ci) => (
                  <div key={col}>
                    <p className="font-jost text-[9px] tracking-[0.25em] uppercase text-champagne mb-4">{col}</p>
                    <ul className="space-y-2">
                      {MEGA_MENU[activeMega].links[ci]?.map(link => (
                        <li key={link.label}>
                          <Link
                            to={link.to}
                            onClick={() => setActiveMega(null)}
                            className="font-jost text-xs text-ivory/60 hover:text-champagne transition-colors"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {/* Featured product */}
                <div className="border-l border-champagne/10 pl-8">
                  <p className="font-jost text-[9px] tracking-[0.25em] uppercase text-champagne mb-4">FEATURED</p>
                  <Link
                    to={`/product/${MEGA_MENU[activeMega].featured.slug}`}
                    onClick={() => setActiveMega(null)}
                    className="group block"
                  >
                    <div className="aspect-square overflow-hidden mb-3">
                      <img
                        src={MEGA_MENU[activeMega].featured.image}
                        alt={MEGA_MENU[activeMega].featured.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="font-cormorant text-ivory text-sm group-hover:text-champagne transition-colors">
                      {MEGA_MENU[activeMega].featured.name}
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <MobileMenu />
    </header>
  );
};

export default Navbar;
