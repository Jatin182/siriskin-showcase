import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GoldDivider from '../components/ui/GoldDivider';

const VALUES = [
  { icon: '🌿', title: 'Ancient Roots', body: 'Every formula draws from 5,000 years of Indian Ayurvedic tradition — ingredients that have stood the test of time.' },
  { icon: '🔬', title: 'Modern Science', body: 'We pair sacred botanicals with cutting-edge actives like Vitamin C, Niacinamide, and Hyaluronic Acid for visible results.' },
  { icon: '✦', title: 'Luxury for All', body: 'We believe luxury skincare should celebrate every Indian skin tone — from NC10 to NC50, every shade, every concern.' },
  { icon: '🌱', title: 'Conscious Beauty', body: 'Responsibly sourced ingredients, recyclable packaging, and cruelty-free across every category.' },
];

const TEAM = [
  { name: 'Dr. Bhumika Ramesh', role: 'Co-Founder', img: null, initials: 'BR' },
  { name: 'Jatin Ramesh', role: 'Co-Founder', img: '/founders/jatin.jpg', initials: 'JR' },
];

const AboutPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    {/* Hero */}
    <div className="relative h-[70vh] overflow-hidden">
      <img
        src="/images/products/serum-flat.jpg"
        alt="About SIRISKIN"
        className="w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/20 via-transparent to-obsidian" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Our Story</p>
          <h1 className="font-cormorant text-ivory text-5xl md:text-7xl font-light leading-tight">
            Born in India.<br />Built for the World.
          </h1>
        </motion.div>
      </div>
    </div>

    <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-20">
      {/* Manifesto */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center mb-20"
      >
        <GoldDivider />
        <p className="font-cormorant text-ivory text-2xl md:text-3xl font-light leading-relaxed mt-12">
          "We started SIRISKIN because we believed Indian skin deserved Indian luxury — formulas that truly understand our melanin, our climate, our centuries of botanical wisdom."
        </p>
        <p className="font-jost text-champagne text-xs tracking-[0.2em] mt-6">— Jatin Ramesh, Co-Founder</p>
      </motion.div>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {VALUES.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-midnight border border-champagne/10 p-6"
          >
            <p className="text-3xl mb-4">{v.icon}</p>
            <p className="font-cormorant text-ivory text-xl mb-2">{v.title}</p>
            <p className="font-jost text-stone text-xs leading-relaxed">{v.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Numbers */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-midnight border border-champagne/10 p-10 mb-20">
        {[
          { num: '100%', label: 'Made in India' },
          { num: '100%', label: 'Cruelty-Free' },
          { num: '2026', label: 'Founded' },
          { num: '5,000', label: 'Years of Tradition' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <p className="font-cormorant text-champagne text-4xl md:text-5xl">{s.num}</p>
            <p className="font-jost text-stone text-xs mt-1 tracking-widest uppercase">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Team */}
      <div className="mb-20">
        <h2 className="font-cormorant text-ivory text-4xl font-light text-center mb-10">The Founders</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl mx-auto">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="aspect-[3/4] overflow-hidden mb-4 warm-overlay bg-midnight border border-champagne/10">
                {member.img ? (
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                    <span className="font-cormorant text-champagne/60 text-6xl font-light">{member.initials}</span>
                    <span className="font-jost text-stone/40 text-[9px] tracking-[0.25em] uppercase">Portrait coming soon</span>
                  </div>
                )}
              </div>
              <p className="font-cormorant text-ivory text-lg">{member.name}</p>
              <p className="font-jost text-champagne text-[10px] tracking-wider uppercase mt-1">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="font-cormorant text-ivory text-3xl mb-4 font-light">Ready to start your ritual?</p>
        <div className="flex items-center justify-center gap-6">
          <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px] px-10">SHOP THE COLLECTION</Link>
          <a
            href="https://www.instagram.com/siriskin.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-jost text-[10px] tracking-[0.2em] uppercase text-champagne border-b border-champagne/40 pb-0.5 hover:border-champagne transition-colors"
          >
            Follow @siriskin.in
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default AboutPage;
