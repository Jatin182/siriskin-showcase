import { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import MarqueeBar from '../components/home/MarqueeBar';
import FeaturedCategories from '../components/home/FeaturedCategories';
import BestSellers from '../components/home/BestSellers';
import EditorialBanner from '../components/home/EditorialBanner';
import IngredientStory from '../components/home/IngredientStory';
import BeforeAfterSlider from '../components/home/BeforeAfterSlider';
import TestimonialsCarousel from '../components/home/TestimonialsCarousel';
import InstagramFeed from '../components/home/InstagramFeed';
import NewsletterSection from '../components/home/NewsletterSection';
import QuickViewModal from '../components/shop/QuickViewModal';

const HomePage = () => {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <HeroSection />
      <MarqueeBar />
      <FeaturedCategories />
      <BestSellers onQuickView={setQuickViewProduct} />
      <EditorialBanner />
      <IngredientStory />
      <BeforeAfterSlider />
      <TestimonialsCarousel />
      <InstagramFeed />
      <NewsletterSection />
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
};

export default HomePage;
