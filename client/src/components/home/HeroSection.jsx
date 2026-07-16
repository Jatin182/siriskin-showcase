import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from '../ui/Button';

const words1 = ['The', 'Art', 'of'];
const words2 = ['Luminous', 'Skin'];

const HeroSection = () => {
  const sectionRef = useRef(null);
  const scrollDown = () => sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' });
  const scrollToCategories = () => {
    const el = document.getElementById('featured-categories') || sectionRef.current?.nextElementSibling;
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden grain-overlay bg-obsidian">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/products/hero-bg.jpg"
          alt="SIRISKIN hero"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/30 via-obsidian/20 to-obsidian" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-jost text-champagne text-[11px] tracking-[0.3em] uppercase mb-8"
        >
          Crafted in India. Coveted Worldwide.
        </motion.p>

        <h1 className="font-cormorant font-light leading-none mb-2">
          <div className="overflow-hidden">
            <motion.div
              className="flex items-center justify-center gap-4 text-ivory"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}
            >
              {words1.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.div>
          </div>
          <div className="overflow-hidden">
            <motion.div
              className="flex items-center justify-center gap-4 italic text-champagne-light"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}
            >
              {words2.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex items-center justify-center gap-4 mt-12 flex-wrap"
        >
          <Button variant="gold" size="lg" onClick={scrollToCategories}>
            SHOP NOW
          </Button>
          <Link to="/shop/kits">
            <Button variant="outline" size="lg">
              DISCOVER THE RITUAL
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone hover:text-champagne transition-colors"
      >
        <span className="font-jost text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
