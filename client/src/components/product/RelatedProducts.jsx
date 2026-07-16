import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRelated } from '../../hooks/useProducts';
import ProductCard from '../ui/ProductCard';
import { SkeletonGrid } from '../ui/SkeletonCard';

const RelatedProducts = ({ slug, category, onQuickView }) => {
  const { data: related, isLoading } = useRelated(slug);

  if (!isLoading && !related?.length) return null;

  return (
    <section className="py-16 border-t border-champagne/10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-2">You May Also Love</p>
        <h3 className="font-cormorant text-ivory text-3xl font-light">Complete Your Ritual</h3>
      </motion.div>

      {isLoading ? (
        <SkeletonGrid count={4} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {related.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ProductCard product={product} onQuickView={onQuickView} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default RelatedProducts;
