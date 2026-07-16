import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFoundPage = () => (
  <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center px-6 text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <p className="font-cormorant text-champagne text-[120px] md:text-[180px] leading-none font-light opacity-10 select-none">
        404
      </p>
      <div className="-mt-10 md:-mt-16">
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Page Not Found</p>
        <h1 className="font-cormorant text-ivory text-4xl md:text-5xl font-light mb-4">
          This page has left the ritual.
        </h1>
        <p className="font-jost text-stone text-sm mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back to the good stuff.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-luxury btn-luxury-gold text-[10px] px-8">BACK TO HOME</Link>
          <Link to="/shop" className="btn-luxury btn-luxury-outline text-[10px] px-8">SHOP ALL</Link>
        </div>
      </div>
    </motion.div>
  </div>
);

export default NotFoundPage;
