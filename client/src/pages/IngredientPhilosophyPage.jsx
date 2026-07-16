import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GoldDivider from '../components/ui/GoldDivider';

const PILLARS = [
  {
    name: 'Saffron',
    origin: 'Kashmir, India',
    story: 'The most expensive spice in the world, saffron has been used in Indian beauty for over 5,000 years. Rich in crocin and safranal, it inhibits melanin synthesis and provides extraordinary antioxidant protection.',
    benefit: 'Brightens, evens skin tone, antioxidant protection',
    img: '/images/saffron-bowl.jpg',
    products: 2,
  },
  {
    name: 'Turmeric',
    origin: 'Kerala, India',
    story: 'The cornerstone of the Haldi ceremony, turmeric\'s curcumin is one of the most studied anti-inflammatory compounds in the world. We use a stabilised, cosmetic-grade extract that delivers proven skin-brightening benefits without staining.',
    benefit: 'Anti-inflammatory, brightening, antimicrobial',
    img: '/images/turmeric.jpg',
    products: 5,
  },
  {
    name: 'Rose Absolute',
    origin: 'Kannauj, India',
    story: 'Kannauj, the "Grasse of India", produces the world\'s finest attar. Our Rosa damascena absolute is cold-processed to preserve its full spectrum of bioactives — including flavonoids, terpenes, and rosehip compounds that tone, hydrate, and heal.',
    benefit: 'Toning, hydrating, cell renewal',
    img: '/images/rose.webp',
    products: 4,
  },
  {
    name: 'Blue Lotus',
    origin: 'Sacred Ponds, Bengal',
    story: 'Nymphaea caerulea, revered in Hindu and Buddhist tradition, is extraordinarily rich in flavonoids and antioxidants. Clinical studies show significant reduction in inflammatory markers and visible improvement in cellular recovery after topical application.',
    benefit: 'Calms inflammation, accelerates healing, antioxidant',
    img: '/images/blue-lotus.webp',
    products: 3,
  },
  {
    name: '24K Gold',
    origin: 'Formulated in Mumbai',
    story: 'We use colloidal gold particles at 5–15nm to penetrate the skin\'s surface layer. Gold amplifies the absorption of other actives, provides a subtle luminosity, and has demonstrated anti-inflammatory properties in multiple peer-reviewed studies.',
    benefit: 'Luminosity, enhances absorption, anti-inflammatory',
    img: '/images/products/serum-flat.jpg',
    products: 3,
  },
  {
    name: 'Sandalwood',
    origin: 'Mysore, Karnataka',
    story: 'True Mysore sandalwood (Santalum album) is among the world\'s most prized botanicals. Its alpha and beta santalol compounds have proven anti-inflammatory and skin-brightening properties. We use ethically farmed Mysore sandalwood at therapeutic concentrations.',
    benefit: 'Brightens, reduces inflammation, refines texture',
    img: '/images/sandalwood.jpg',
    products: 2,
  },
];

const IngredientPhilosophyPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    {/* Hero */}
    <div className="text-center py-20 px-6 border-b border-champagne/10">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Our Ingredients</p>
        <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-6">The Ingredient Philosophy</h1>
        <p className="font-jost text-stone text-sm leading-relaxed max-w-2xl mx-auto">
          We never use an ingredient without understanding its origin, its mechanism, and its story. Every botanical in a SIRISKIN formula has been chosen because it is genuinely extraordinary — not because it is trendy.
        </p>
      </motion.div>
    </div>

    <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-16">
      {/* Standard */}
      <div className="bg-midnight border border-champagne/10 p-8 md:p-12 mb-16 max-w-3xl mx-auto text-center">
        <p className="font-cormorant text-champagne text-3xl mb-4 font-light">The SIRISKIN Standard</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {[
            { icon: '🧪', label: 'Clinically Tested', body: 'Every active is used at its proven effective concentration, validated by in-vitro and in-vivo data.' },
            { icon: '🌿', label: 'Ethically Sourced', body: 'We work directly with farmers and cooperatives across India to ensure fair trade and sustainable harvesting.' },
            { icon: '✓', label: 'Dermatologist Approved', body: 'All formulas are reviewed by a panel of dermatologists and tested for safety on Indian skin tones.' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl mb-2">{s.icon}</p>
              <p className="font-cormorant text-ivory text-lg mb-1">{s.label}</p>
              <p className="font-jost text-stone text-xs leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredient cards */}
      <div className="space-y-16">
        {PILLARS.map((ing, i) => (
          <motion.div
            key={ing.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? 'md:grid-flow-dense' : ''}`}
          >
            <div className={`overflow-hidden aspect-video md:aspect-square warm-overlay ${i % 2 !== 0 ? 'md:col-start-2' : ''}`}>
              <img src={ing.img} alt={ing.name} className="w-full h-full object-cover" />
            </div>
            <div className={i % 2 !== 0 ? 'md:col-start-1 md:row-start-1' : ''}>
              <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-champagne mb-2">{ing.origin}</p>
              <h2 className="font-cormorant text-ivory text-4xl font-light mb-4">{ing.name}</h2>
              <p className="font-jost text-stone text-sm leading-relaxed mb-5">{ing.story}</p>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-champagne text-[10px]">→</span>
                <p className="font-jost text-stone text-xs italic">{ing.benefit}</p>
              </div>
              <p className="font-jost text-[9px] tracking-wider text-stone">Found in {ing.products} SIRISKIN formulas</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-20 py-16 border-t border-champagne/10">
        <GoldDivider />
        <p className="font-cormorant text-ivory text-3xl mt-10 mb-4 font-light">Experience the Ingredients</p>
        <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px] px-10">SHOP THE COLLECTION</Link>
      </div>
    </div>
  </div>
);

export default IngredientPhilosophyPage;
