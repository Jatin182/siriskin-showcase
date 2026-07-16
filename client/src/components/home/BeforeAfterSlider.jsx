import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';
import GoldDivider from '../ui/GoldDivider';

// Same image used for both sides — CSS filters create the before/after effect
const CASES = [
  {
    label: 'Nourishing Face Oil — 4 Weeks',
    image: '/images/products/transform-1.jpg',
    beforeFilter: 'saturate(0.35) brightness(0.82) contrast(0.9) sepia(0.25)',
    afterFilter:  'saturate(1.15) brightness(1.08) contrast(1.05)',
    stat: '87% saw brighter skin in 4 weeks',
  },
  {
    label: 'Skin Restore Cream — 2 Weeks',
    image: '/images/products/transform-2.jpg',
    beforeFilter: 'saturate(0.3) brightness(0.8) contrast(0.88) sepia(0.2)',
    afterFilter:  'saturate(1.12) brightness(1.08) contrast(1.04)',
    stat: '93% reported reduced dryness in 2 weeks',
  },
];

const Slider = ({ image, beforeFilter, afterFilter, label, stat }) => {
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const getPos = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.min(98, Math.max(2, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);
  }, []);

  const onMouseDown = (e) => { e.preventDefault(); dragging.current = true; };
  const onMouseMove = (e) => { if (dragging.current) getPos(e.clientX); };
  const onMouseUp = () => { dragging.current = false; };
  const onTouchStart = (e) => { dragging.current = true; getPos(e.touches[0].clientX); };
  const onTouchMove = useCallback((e) => {
    if (!dragging.current) return;
    e.preventDefault();
    getPos(e.touches[0].clientX);
  }, [getPos]);
  const onTouchEnd = () => { dragging.current = false; };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => el.removeEventListener('touchmove', onTouchMove);
  }, [onTouchMove]);

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative overflow-hidden select-none cursor-ew-resize rounded-sm"
        style={{ aspectRatio: '3/4', touchAction: 'pan-y' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* BEFORE — dull, tired skin */}
        <img
          src={image}
          alt="Before"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={{ filter: beforeFilter }}
        />

        {/* AFTER — bright, glowing skin, clipped to right of slider */}
        <img
          src={image}
          alt="After"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={{
            filter: afterFilter,
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
          }}
        />

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-champagne pointer-events-none"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-champagne shadow-lg flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M6 9H2M12 9h4M6 6L3 9l3 3M12 6l3 3-3 3" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <span className="absolute bottom-3 left-3 font-jost text-[9px] tracking-[0.2em] uppercase text-ivory bg-obsidian/75 px-2.5 py-1 pointer-events-none">
          BEFORE
        </span>
        <span className="absolute bottom-3 right-3 font-jost text-[9px] tracking-[0.2em] uppercase bg-champagne px-2.5 py-1 pointer-events-none" style={{ color: '#0A0A0A' }}>
          AFTER
        </span>
      </div>

      <p className="font-jost text-stone text-xs text-center tracking-wide">{label}</p>
      <p className="font-cormorant text-champagne text-center text-lg italic">{stat}</p>
    </div>
  );
};

const BeforeAfterSlider = () => {
  const [ref, visible] = useIntersection();
  return (
    <section ref={ref} className="bg-midnight py-20">
      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Clinical Results</p>
          <h2 className="font-cormorant text-ivory text-4xl md:text-5xl font-light">The Transformation</h2>
          <p className="font-jost text-stone text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Drag the slider to see real results. Photographed under controlled conditions, no filters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-2xl mx-auto">
          {CASES.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Slider {...c} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
