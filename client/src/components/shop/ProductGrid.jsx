import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../ui/ProductCard';
import { SkeletonGrid } from '../ui/SkeletonCard';

const ProductGrid = ({ products, isLoading, onQuickView }) => {
  if (isLoading) return <SkeletonGrid count={8} />;

  if (!products?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="font-cormorant text-ivory text-3xl mb-3">No products found</p>
        <p className="font-jost text-stone text-sm">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      <AnimatePresence mode="popLayout">
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
          >
            <ProductCard product={product} onQuickView={onQuickView} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ProductGrid;
