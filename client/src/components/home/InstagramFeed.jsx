import { motion } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';
import GoldDivider from '../ui/GoldDivider';

const POSTS = [
  { img: '/images/products/barrier-repair-jar.jpg', likes: '2.4k' },
  { img: '/images/products/restore-cream-swatch.jpg', likes: '1.8k' },
  { img: '/images/products/serum-hero.jpg', likes: '3.1k' },
  { img: '/images/saffron-bowl.jpg', likes: '967' },
  { img: '/images/rose.webp', likes: '4.2k' },
  { img: '/images/products/serum-flat.jpg', likes: '1.5k' },
];

const InstagramFeed = () => {
  const [ref, visible] = useIntersection();
  return (
    <section ref={ref} className="bg-mist py-20">
      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne-dark mb-3">Community</p>
          <h2 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">@SIRISKIN.IN</h2>
          <p className="font-jost text-stone text-sm mt-2">Tag us in your ritual ✦</p>
        </motion.div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-1.5">
          {POSTS.map((post, i) => (
            <motion.a
              key={i}
              href="https://www.instagram.com/siriskin.in"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={visible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative overflow-hidden aspect-square block warm-overlay"
            >
              <img src={post.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                  <svg className="w-5 h-5 text-ivory mx-auto mb-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="font-jost text-ivory text-[10px]">♥ {post.likes}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href="https://www.instagram.com/siriskin.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-jost text-[10px] tracking-[0.25em] uppercase text-champagne-dark border-b border-champagne-dark/40 pb-0.5 hover:border-champagne-dark transition-colors"
          >
            Follow @SIRISKIN.IN
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramFeed;
