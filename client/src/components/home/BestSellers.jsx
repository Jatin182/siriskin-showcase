import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import ProductCard from '../ui/ProductCard';
import { SkeletonGrid } from '../ui/SkeletonCard';
import { useBestsellers } from '../../hooks/useProducts';
import { useIntersection } from '../../hooks/useIntersection';
import GoldDivider from '../ui/GoldDivider';

const BestSellers = ({ onQuickView }) => {
  const { data: products, isLoading } = useBestsellers();
  const [ref, visible] = useIntersection();

  return (
    <section ref={ref} className="bg-obsidian py-20">
      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="section-heading mb-4">
            <h2 className="font-cormorant text-ivory text-4xl md:text-5xl font-light px-6">THE EDIT</h2>
          </div>
          <p className="font-jost text-stone text-xs tracking-widest uppercase">Our bestselling formulas, loved by thousands</p>
        </motion.div>

        {isLoading ? (
          <SkeletonGrid count={4} />
        ) : (
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={1.2}
            spaceBetween={16}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{ 640: { slidesPerView: 2.2 }, 1024: { slidesPerView: 4, spaceBetween: 24 } }}
            className="products-swiper"
          >
            {(products || []).map(product => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} onQuickView={onQuickView} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default BestSellers;
