import { useState } from 'react';
import { motion } from 'framer-motion';
import StarRating from '../ui/StarRating';

const MOCK_REVIEWS = [
  { name: 'Priya S.', skin: 'Combination', rating: 5, date: 'Mar 2025', body: 'Absolutely transformed my skin in 3 weeks. The texture is luxurious and the results are real — my dark spots have visibly faded.', verified: true },
  { name: 'Ananya R.', skin: 'Dry', rating: 5, date: 'Feb 2025', body: 'I was skeptical but this product exceeded all my expectations. The packaging is beautiful and the formula feels incredibly premium.', verified: true },
  { name: 'Kavya N.', skin: 'Oily', rating: 4, date: 'Feb 2025', body: 'Great results, especially for the price point. I noticed brighter skin within the first week. Would recommend!', verified: true },
  { name: 'Meera P.', skin: 'Sensitive', rating: 5, date: 'Jan 2025', body: 'I have very sensitive skin and this product did not irritate me at all. Finally found something that works!', verified: true },
];

const ReviewsSection = ({ product }) => {
  const [showForm, setShowForm] = useState(false);
  const rating = product?.rating || 4.8;
  const count = product?.reviewCount || MOCK_REVIEWS.length;

  const dist = [
    { stars: 5, pct: 78 },
    { stars: 4, pct: 15 },
    { stars: 3, pct: 5 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
  ];

  return (
    <section className="py-16 border-t border-champagne/10">
      <div className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Summary */}
        <div className="text-center md:border-r border-champagne/10 pr-0 md:pr-10">
          <p className="font-cormorant text-champagne text-7xl">{rating.toFixed(1)}</p>
          <StarRating rating={rating} size={16} className="justify-center my-2" />
          <p className="font-jost text-stone text-xs">{count} reviews</p>
        </div>

        {/* Distribution */}
        <div className="md:col-span-2 space-y-2">
          {dist.map(({ stars, pct }) => (
            <div key={stars} className="flex items-center gap-3">
              <span className="font-jost text-stone text-xs w-4">{stars}</span>
              <div className="flex-1 h-1.5 bg-midnight rounded-full overflow-hidden">
                <div className="h-full bg-champagne rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <span className="font-jost text-stone text-[10px] w-8 text-right">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => setShowForm(f => !f)}
        className="btn-luxury btn-luxury-outline text-[10px] mb-10"
      >
        WRITE A REVIEW
      </button>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-midnight border border-champagne/10 p-6 mb-10"
        >
          <p className="font-cormorant text-ivory text-xl mb-4">Share Your Experience</p>
          <div className="space-y-4">
            <input className="input-luxury w-full text-sm" placeholder="Your name" />
            <textarea className="input-luxury w-full text-sm min-h-24 resize-none" placeholder="Your review..." />
            <button className="btn-luxury btn-luxury-gold text-[10px]">SUBMIT REVIEW</button>
          </div>
        </motion.div>
      )}

      <div className="space-y-6">
        {MOCK_REVIEWS.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="border-b border-champagne/10 pb-6"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-champagne/15 border border-champagne/30 flex items-center justify-center text-champagne font-jost text-xs">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-jost text-ivory text-xs">{r.name}</p>
                  <p className="font-jost text-stone text-[10px]">{r.skin} skin{r.verified && ' · ✓ Verified Purchase'}</p>
                </div>
              </div>
              <span className="font-jost text-stone text-[10px]">{r.date}</span>
            </div>
            <StarRating rating={r.rating} size={12} className="mb-2" />
            <p className="font-jost text-stone text-xs leading-relaxed">{r.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
