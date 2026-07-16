import { X } from 'lucide-react';

const FilterChips = ({ filters, onRemove }) => {
  const chips = [];

  if (filters.priceRange) chips.push({ key: 'priceRange', label: filters.priceRange.label });
  (filters.skinType || []).forEach(s => chips.push({ key: 'skinType', val: s, label: s }));
  (filters.concerns || []).forEach(c => chips.push({ key: 'concerns', val: c, label: c }));
  (filters.badges || []).forEach(b => chips.push({ key: 'badges', val: b, label: b.replace('-', ' ') }));
  if (filters.minRating) chips.push({ key: 'minRating', label: `${filters.minRating}★+` });

  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {chips.map((chip, i) => (
        <button
          key={i}
          onClick={() => onRemove(chip.key, chip.val)}
          className="flex items-center gap-1.5 font-jost text-[10px] tracking-[0.1em] uppercase text-champagne border border-champagne/30 px-3 h-7 hover:border-champagne/70 transition-colors"
          style={{ borderRadius: '9999px' }}
        >
          {chip.label}
          <X size={8} />
        </button>
      ))}
    </div>
  );
};

export default FilterChips;
