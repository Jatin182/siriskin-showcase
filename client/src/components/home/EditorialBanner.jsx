import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';
import Button from '../ui/Button';
import GoldDivider from '../ui/GoldDivider';

const INGREDIENTS_HIGHLIGHTS = [
  { icon: '🌿', name: 'Saffron Extract', benefit: 'Brightens & Evens' },
  { icon: '✨', name: '24K Gold', benefit: 'Amplifies Luminosity' },
  { icon: '💧', name: 'Squalane', benefit: 'Weightless Nourishment' },
];

const Banner = ({ reverse, img, heading, sub, cta, ctaLink, highlights }) => {
  const [ref, visible] = useIntersection();
  return (
    <div ref={ref} className={`grid grid-cols-1 md:grid-cols-2 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
      <motion.div
        initial={{ opacity: 0, x: reverse ? 30 : -30 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
        className={`relative overflow-hidden aspect-square md:aspect-auto md:h-[500px] warm-overlay ${reverse ? 'md:order-2' : ''}`}
      >
        <img src={img} alt={heading} className="w-full h-full object-cover" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: reverse ? -30 : 30 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.15 }}
        className={`px-8 md:px-16 py-12 md:py-16 bg-midnight ${reverse ? 'md:order-1' : ''}`}
      >
        <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-4">Featured</p>
        <h2 className="font-cormorant text-ivory text-4xl md:text-5xl font-light leading-tight mb-4">{heading}</h2>
        <p className="font-jost text-stone text-sm leading-relaxed mb-8">{sub}</p>
        {highlights && (
          <div className="flex flex-wrap gap-4 mb-8">
            {highlights.map(({ icon, name, benefit }) => (
              <div key={name} className="flex items-center gap-2 border border-champagne/10 px-3 py-2">
                <span>{icon}</span>
                <div>
                  <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne">{name}</p>
                  <p className="font-jost text-[10px] text-stone">{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <Button variant="gold" size="md" as={Link} to={ctaLink}>{cta}</Button>
      </motion.div>
    </div>
  );
};

const EditorialBanner = () => (
  <section className="bg-obsidian">
    <GoldDivider />
    <Banner
      img="/images/products/serum-flat.jpg"
      heading="The Nourishing Face Oil"
      sub="Liquid gold for your skin. Sugarcane Squalane, cold-pressed Rosehip, sacred Saffron and 24K Gold — a featherweight elixir for a glow that looks lit from within."
      cta="SHOP THE OIL"
      ctaLink="/product/nourishing-face-oil"
      highlights={INGREDIENTS_HIGHLIGHTS}
    />
    <GoldDivider />
    <Banner
      reverse
      img="/images/products/restore-cream-swatch.jpg"
      heading="The Complete Ritual"
      sub="Purify with Turmeric and Neem. Nourish with Saffron and 24K Gold. Restore with triple ceramides. Three steps, morning and night — now together in one ritual kit."
      cta="SHOP THE RITUAL KIT"
      ctaLink="/product/complete-ritual-kit"
    />
  </section>
);

export default EditorialBanner;
