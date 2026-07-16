import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const ProductImageGallery = ({ images = [], name = '' }) => {
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const prev = () => setCurrent(i => (i - 1 + images.length) % images.length);
  const next = () => setCurrent(i => (i + 1) % images.length);

  return (
    <div className="sticky top-24">
      {/* Main image */}
      <div className="relative aspect-square overflow-hidden warm-overlay group mb-3">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${name} ${current + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover cursor-zoom-in"
            onClick={() => setZoomed(true)}
          />
        </AnimatePresence>

        <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-midnight/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronLeft size={16} className="text-ivory" />
        </button>
        <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-midnight/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={16} className="text-ivory" />
        </button>
        <button
          onClick={() => setZoomed(true)}
          className="absolute top-3 right-3 w-8 h-8 bg-midnight/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ZoomIn size={14} className="text-ivory" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? 'bg-champagne w-3' : 'bg-ivory/40'}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`aspect-square overflow-hidden border-2 transition-all ${i === current ? 'border-champagne' : 'border-transparent opacity-60 hover:opacity-80'}`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {zoomed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-obsidian/95 z-[300] flex items-center justify-center p-8"
          onClick={() => setZoomed(false)}
        >
          <img src={images[current]} alt={name} className="max-w-full max-h-full object-contain" />
          <button
            onClick={() => setZoomed(false)}
            className="absolute top-6 right-6 text-stone hover:text-ivory font-jost text-xs tracking-wider"
          >
            CLOSE ✕
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default ProductImageGallery;
