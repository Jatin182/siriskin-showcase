import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';
import StarRating from '../ui/StarRating';
import { useIntersection } from '../../hooks/useIntersection';
import GoldDivider from '../ui/GoldDivider';

const TESTIMONIALS = [
  { name: 'Priya S.', skin: 'Combination', rating: 5, quote: 'The Nourishing Face Oil transformed my skin in 2 weeks. My dark spots are visibly lighter and I have this incredible glow. Worth every single rupee.', verified: true },
  { name: 'Ananya R.', skin: 'Dry', rating: 5, quote: 'I\'ve been searching for a luxury skincare brand that truly understands Indian skin. SiriSkin is it. The three-step ritual made my skin look ethereal on my wedding day.', verified: true },
  { name: 'Kavya N.', skin: 'Oily', rating: 5, quote: 'The Skin Purifying Bar cleanses deeply without stripping my skin. Even through a 3-day wedding in Chennai heat, my skin stayed calm and clear.', verified: true },
  { name: 'Meera P.', skin: 'Sensitive', rating: 5, quote: 'As someone with extremely sensitive skin, I\'ve always been afraid of new products. SIRISKIN\'s Skin Restore Cream gave me the confidence to build a proper routine.', verified: true },
  { name: 'Shreya K.', skin: 'Normal', rating: 5, quote: 'The saffron in the face oil is the real deal — my NC35 skin has never looked this even. It layers beautifully under makeup with zero pilling.', verified: true },
  { name: 'Divya M.', skin: 'Combination', rating: 5, quote: 'The full ritual — Purifying Bar, Face Oil, Restore Cream — replaced my seven-product routine. Simpler, more luxurious, and my skin has honestly never been happier.', verified: true },
];

const TestimonialsCarousel = () => {
  const [ref, visible] = useIntersection();
  return (
    <section ref={ref} className="bg-obsidian py-20">
      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Reviews</p>
          <h2 className="font-cormorant text-ivory text-4xl md:text-5xl font-light">Loved by Thousands</h2>
        </motion.div>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
          className="products-swiper"
        >
          {TESTIMONIALS.map((t, i) => (
            <SwiperSlide key={i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-midnight border border-champagne/8 p-6 h-full flex flex-col"
              >
                <StarRating rating={t.rating} size={14} className="mb-4" />
                <p className="font-playfair text-ivory/90 text-base italic leading-relaxed flex-1 mb-5">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-champagne/10">
                  <div className="w-8 h-8 rounded-full bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne font-jost text-xs">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-jost text-ivory text-xs">{t.name}</p>
                    <p className="font-jost text-stone text-[10px]">{t.skin} skin{t.verified && ' · ✓ Verified'}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
