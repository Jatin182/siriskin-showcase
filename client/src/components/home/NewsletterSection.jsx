import { useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';
import toast from 'react-hot-toast';
import api from '../../services/api';

const TOAST_STYLE = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ref, visible] = useIntersection();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    try {
      await api.post('/newsletter/subscribe', { email });
      setDone(true);
      toast.success('Welcome to the ritual ✦', TOAST_STYLE);
    } catch (err) {
      const msg = err.response?.data?.message;
      if (msg === 'You are already subscribed') {
        toast('You\'re already part of the ritual ✦', TOAST_STYLE);
        setDone(true);
      } else {
        toast.error(msg || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section ref={ref} className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(135deg, #4A1528 0%, #12101A 50%, #0A0A0A 100%)' }}>
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A96E' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-4">Exclusive Access</p>
          <h2 className="font-cormorant text-ivory text-4xl md:text-5xl font-light mb-4">Join the Ritual</h2>
          <p className="font-jost text-stone text-sm leading-relaxed mb-10">
            Early access to new launches. Exclusive offers. Skincare wisdom from our experts. No spam — only the good stuff.
          </p>
          {done ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <p className="font-cormorant text-champagne text-3xl mb-2">Welcome to SIRISKIN ✦</p>
              <p className="font-jost text-stone text-sm">You're officially part of the ritual. Check your inbox.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-0 max-w-md mx-auto">
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="Your email address"
                className="flex-1 input-luxury text-sm"
                style={{ borderRadius: '9999px 0 0 9999px', borderRight: 'none' }}
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-luxury btn-luxury-gold text-[10px] px-6 shrink-0 disabled:opacity-60"
                style={{ borderRadius: '0 9999px 9999px 0' }}
              >
                {loading ? '...' : 'SUBSCRIBE'}
              </button>
            </form>
          )}
          <p className="font-jost text-[10px] text-stone/50 mt-4 tracking-wide">No spam. Unsubscribe anytime.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
