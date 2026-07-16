import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { X, ChevronRight, Instagram } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';

const links = [
  { to: '/shop/skincare', label: 'Skincare' },
  { to: '/shop/makeup', label: 'Makeup' },
  { to: '/shop/body', label: 'Body & Fragrance' },
  { to: '/shop/kits', label: 'Kits & Sets' },
  { to: '/quiz', label: 'Skin Quiz' },
  { to: '/rewards', label: 'Rewards' },
  { to: '/about', label: 'About' },
  { to: '/gifts', label: 'Gift Guide' },
];

const MobileMenu = () => {
  const { mobileMenuOpen, closeMobileMenu } = useUiStore();

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-obsidian/70 z-[150]"
            onClick={closeMobileMenu}
          />
          <motion.div
            initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed top-0 left-0 bottom-0 w-80 bg-midnight border-r border-champagne/10 z-[160] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-champagne/10">
              <span className="font-cormorant text-2xl tracking-[6px] text-champagne">SIRISKIN</span>
              <button onClick={closeMobileMenu} className="text-stone hover:text-champagne transition-colors">
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-6 px-6">
              {links.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 border-b border-champagne/5 font-jost text-[11px] tracking-[0.18em] uppercase transition-colors ${isActive ? 'text-champagne' : 'text-ivory/70 hover:text-champagne'}`
                  }
                >
                  {label}
                  <ChevronRight size={14} className="text-stone" />
                </NavLink>
              ))}
            </nav>
            <div className="px-6 py-6 border-t border-champagne/10">
              <div className="flex items-center gap-3 mb-4">
                <a
                  href="https://www.instagram.com/siriskin.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-stone hover:text-champagne transition-colors flex items-center gap-2"
                >
                  <Instagram size={18} />
                  <span className="font-jost text-[10px] tracking-wide">@siriskin.in</span>
                </a>
              </div>
              <p className="font-jost text-[10px] text-stone tracking-wider">© 2026 SIRISKIN. Made with ♥ in India</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
