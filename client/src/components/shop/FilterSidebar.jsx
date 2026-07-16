import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const PRICE_RANGES = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 – ₹2,500', min: 1000, max: 2500 },
  { label: '₹2,500 – ₹5,000', min: 2500, max: 5000 },
  { label: '₹5,000+', min: 5000, max: 99999 },
];

const SKIN_TYPES = ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'];
const CONCERNS = ['Brightening', 'Anti-Aging', 'Acne', 'Hydration', 'Dark Spots', 'Pores', 'Sensitivity', 'Uneven Tone'];

const Section = ({ title, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-champagne/10 py-5">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full font-jost text-[10px] tracking-[0.2em] uppercase text-champagne mb-0"
      >
        {title}
        <ChevronDown size={12} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CheckItem = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-3 cursor-pointer group">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="custom-checkbox"
    />
    <span className="font-jost text-xs text-stone group-hover:text-ivory transition-colors">{label}</span>
  </label>
);

const FilterSidebar = ({ filters, onChange, onClear }) => {
  const toggle = (key, val) => {
    const arr = filters[key] || [];
    onChange(key, arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
  };

  return (
    <aside className="w-64 shrink-0">
      <div className="flex items-center justify-between mb-6">
        <span className="font-jost text-[10px] tracking-[0.2em] uppercase text-champagne">Filters</span>
        <button
          onClick={onClear}
          className="font-jost text-[10px] text-stone hover:text-champagne transition-colors underline underline-offset-2"
        >
          Clear all
        </button>
      </div>

      <Section title="Price">
        {PRICE_RANGES.map(r => (
          <CheckItem
            key={r.label}
            label={r.label}
            checked={filters.priceRange?.label === r.label}
            onChange={() => onChange('priceRange', filters.priceRange?.label === r.label ? null : r)}
          />
        ))}
      </Section>

      <Section title="Skin Type">
        {SKIN_TYPES.map(s => (
          <CheckItem
            key={s}
            label={s}
            checked={(filters.skinType || []).includes(s)}
            onChange={() => toggle('skinType', s)}
          />
        ))}
      </Section>

      <Section title="Concerns">
        {CONCERNS.map(c => (
          <CheckItem
            key={c}
            label={c}
            checked={(filters.concerns || []).includes(c)}
            onChange={() => toggle('concerns', c)}
          />
        ))}
      </Section>

      <Section title="Highlights">
        {['New', 'Bestseller', 'Limited Edition'].map(b => (
          <CheckItem
            key={b}
            label={b}
            checked={(filters.badges || []).includes(b.toLowerCase().replace(' ', '-'))}
            onChange={() => toggle('badges', b.toLowerCase().replace(' ', '-'))}
          />
        ))}
      </Section>

      <Section title="Rating">
        {[4, 3].map(r => (
          <CheckItem
            key={r}
            label={`${r}★ & above`}
            checked={filters.minRating === r}
            onChange={() => onChange('minRating', filters.minRating === r ? null : r)}
          />
        ))}
      </Section>
    </aside>
  );
};

export default FilterSidebar;
