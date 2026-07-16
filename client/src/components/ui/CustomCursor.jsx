import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }));
    };
    const handleOver = (e) => {
      const el = e.target.closest('a, button, [role="button"], input, select, textarea, label, [tabindex]');
      setHovered(!!el);
    };
    const handleDown = () => setClicked(true);
    const handleUp = () => setClicked(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: pos.x - (hovered ? 20 : 10),
        y: pos.y - (hovered ? 20 : 10),
        width: hovered ? 40 : 20,
        height: hovered ? 40 : 20,
        backgroundColor: hovered ? 'rgba(201,169,110,0.15)' : 'transparent',
        scale: clicked ? 0.8 : 1,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      style={{
        borderRadius: '50%',
        border: '1.5px solid #C9A96E',
        mixBlendMode: 'normal',
      }}
    />
  );
};

export default CustomCursor;
