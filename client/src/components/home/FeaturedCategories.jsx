import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';

const CATEGORIES = [
  { label: 'Skincare', path: '/shop/skincare', img: '/images/products/serum-flat.jpg', span: 'col-span-2 row-span-2' },
  { label: 'Face Oils', path: '/shop/skincare', img: '/images/products/serum-hero.jpg', span: '' },
  { label: 'Cleansers', path: '/shop/skincare', img: '/images/products/purifying-bar.jpg', span: '' },
  { label: 'Moisturizers', path: '/shop/skincare', img: '/images/products/barrier-repair-jar.jpg', span: '' },
  { label: 'Kits & Sets', path: '/shop/kits', img: '/images/products/restore-cream-swatch.jpg', span: '' },
];

const CategoryTile = ({ label, path, img, span, comingSoon, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className={`relative overflow-hidden group ${span}`}
    style={{ minHeight: 180 }}
  >
    <Link to={path} className="block h-full">
      <img src={img} alt={label} className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 ${comingSoon ? 'grayscale-[35%] opacity-80' : ''}`} style={{ minHeight: 180 }} />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
      <div className="absolute inset-0 border border-transparent group-hover:border-champagne/40 transition-all duration-300" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-champagne mb-0.5">{comingSoon ? 'COMING SOON' : 'SHOP'}</p>
        <h3 className="font-cormorant text-ivory text-xl font-light">{label}</h3>
      </div>
    </Link>
  </motion.div>
);

const FeaturedCategories = () => {
  const [ref, visible] = useIntersection();
  return (
    <section ref={ref} id="featured-categories" className="bg-obsidian py-20 px-6 md:px-8">
      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Explore</p>
          <h2 className="font-cormorant text-ivory text-5xl md:text-6xl font-light">Shop by Category</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {CATEGORIES.map((cat, i) => <CategoryTile key={cat.label} {...cat} index={i} />)}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
