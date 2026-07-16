import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, ChevronDown } from 'lucide-react';
import GoldDivider from '../ui/GoldDivider';
import toast from 'react-hot-toast';
import api from '../../services/api';

const FooterSection = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-champagne/5 md:border-none">
      <button
        className="w-full flex items-center justify-between py-4 md:py-0 md:cursor-default"
        onClick={() => setOpen(o => !o)}
      >
        <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-champagne">{title}</p>
        <ChevronDown size={14} className={`md:hidden text-stone transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 md:block ${open ? 'max-h-96' : 'max-h-0 md:max-h-none'}`}>
        {children}
      </div>
    </div>
  );
};

const TOAST_STYLE = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    try {
      await api.post('/newsletter/subscribe', { email });
      setSubscribed(true);
      toast.success('Welcome to the ritual ✦', TOAST_STYLE);
    } catch (err) {
      const msg = err.response?.data?.message;
      if (msg === 'You are already subscribed') {
        toast('Already subscribed ✦', TOAST_STYLE);
        setSubscribed(true);
      } else {
        toast.error(msg || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-obsidian border-t border-champagne/10">
      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-0 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1 pb-6 md:pb-0 border-b border-champagne/5 md:border-none">
            <Link to="/">
              <span className="font-cormorant text-3xl tracking-[8px] text-champagne font-light">SIRISKIN</span>
            </Link>
            <p className="font-jost text-xs text-stone mt-3 leading-relaxed">
              Crafted in India.<br />Coveted Worldwide.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.instagram.com/siriskin.in"
                target="_blank"
                rel="noopener noreferrer"
                title="@siriskin.in on Instagram"
                className="w-8 h-8 flex items-center justify-center border border-champagne/20 text-stone hover:text-champagne hover:border-champagne transition-all duration-200"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://www.instagram.com/siriskin.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-jost text-[10px] text-stone hover:text-champagne transition-colors tracking-wide"
              >
                @siriskin.in
              </a>
            </div>
          </div>

          {/* Shop */}
          <FooterSection title="Shop">
            <ul className="space-y-2.5 pb-4 md:pb-0">
              {[['All Products', '/shop'], ['Skincare', '/shop/skincare'], ['Makeup', '/shop/makeup'], ['Body & Fragrance', '/shop/body'], ['Kits & Sets', '/shop/kits']].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="font-jost text-xs text-stone hover:text-champagne transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* Help */}
          <FooterSection title="Help">
            <ul className="space-y-2.5 pb-4 md:pb-0">
              {[['Contact Us', '/contact'], ['FAQ', '/faq'], ['Shipping & Returns', '/shipping'], ['Track Order', '/account/orders']].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="font-jost text-xs text-stone hover:text-champagne transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* About */}
          <FooterSection title="About">
            <ul className="space-y-2.5 pb-4 md:pb-0">
              {[['Our Story', '/about'], ['Ingredient Philosophy', '/ingredients'], ['Skin Quiz', '/quiz'], ['Rewards', '/rewards'], ['Gift Guide', '/gifts']].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="font-jost text-xs text-stone hover:text-champagne transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </FooterSection>

          {/* Newsletter */}
          <div className="pt-4 md:pt-0">
            <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-champagne mb-4">JOIN THE RITUAL</p>
            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-jost text-xs text-champagne"
              >
                ✦ Welcome to the ritual!
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="input-luxury w-full text-xs"
                />
                <button type="submit" disabled={loading} className="w-full btn-luxury btn-luxury-gold text-[10px] h-10 tracking-widest disabled:opacity-60">
                  {loading ? '...' : 'SUBSCRIBE'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-jost text-[10px] text-stone tracking-wider">
          © 2026 SIRISKIN. All rights reserved. Made with ♥ in India.
        </p>
        <div className="flex items-center gap-4">
          {[['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Cookie Policy', '/privacy']].map(([label, to]) => (
            <Link key={label} to={to} className="font-jost text-[10px] text-stone hover:text-champagne transition-colors tracking-wide">{label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {['Visa', 'MC', 'UPI', 'RuPay'].map(p => (
            <span key={p} className="font-jost text-[9px] text-stone/60 border border-stone/20 px-1.5 py-0.5 tracking-wider">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
