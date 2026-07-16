import { motion } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';
import GoldDivider from '../ui/GoldDivider';

const INGREDIENTS = [
  { name: 'Saffron', origin: 'Kashmir, India', story: 'Revered for 5,000 years in Indian beauty rituals for its extraordinary brightening and antioxidant power.', benefit: 'Brightens & Evens Tone', img: '/images/saffron-bowl.jpg' },
  { name: 'Turmeric', origin: 'Kerala, India', story: 'The golden spice of Ayurveda — deeply anti-inflammatory, brightening, and the cornerstone of the Haldi ritual.', benefit: 'Anti-Inflammatory & Glow', img: '/images/turmeric.jpg' },
  { name: 'Rose', origin: 'Kannauj, India', story: 'India\'s ancient fragrance capital yields the world\'s finest rose absolute — healing, toning, and transcendently beautiful.', benefit: 'Tones & Rejuvenates', img: '/images/rose.webp' },
  { name: 'Blue Lotus', origin: 'Sacred Ponds, India', story: 'A sacred flower of Hindu tradition with extraordinary anti-inflammatory and cellular recovery properties.', benefit: 'Recovers & Calms', img: '/images/blue-lotus.webp' },
];

const IngredientStory = () => {
  const [ref, visible] = useIntersection();
  return (
    <section ref={ref} className="bg-mist py-20">
      <GoldDivider />
      <div className="max-w-screen-xl mx-auto px-6 md:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne-dark mb-3">The Source</p>
          <h2 className="font-cormorant text-charcoal text-4xl md:text-5xl font-light">Our Philosophy</h2>
          <p className="font-jost text-stone text-sm mt-3 max-w-xl mx-auto leading-relaxed">Every SiriSkin formula begins with the most extraordinary ingredients India has to offer — elevated by science, delivered with luxury.</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {INGREDIENTS.map((ing, i) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group"
            >
              <div className="overflow-hidden aspect-square mb-4 warm-overlay">
                <img src={ing.img} alt={ing.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" />
              </div>
              <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-champagne-dark mb-1">{ing.origin}</p>
              <h3 className="font-cormorant text-charcoal text-xl mb-1">{ing.name}</h3>
              <p className="font-jost text-stone text-xs leading-relaxed line-clamp-2">{ing.story}</p>
              <p className="font-jost text-[10px] tracking-wide text-champagne-dark mt-2">→ {ing.benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IngredientStory;
