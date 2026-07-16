const ShadeSelector = ({ shades, selected, onChange }) => {
  if (!shades?.length) return null;

  return (
    <div className="mb-6">
      <div className="flex items-baseline gap-2 mb-3">
        <p className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone">Shade:</p>
        <p className="font-jost text-xs text-ivory">{selected?.name || shades[0]?.name}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {shades.map(shade => (
          <button
            key={shade.name}
            onClick={() => onChange(shade)}
            title={shade.name}
            className={`relative w-7 h-7 rounded-full transition-transform duration-150 ${selected?.name === shade.name ? 'scale-110' : 'hover:scale-105'}`}
            style={{ background: shade.hex }}
          >
            {selected?.name === shade.name && (
              <span className="absolute inset-0 rounded-full border-2 border-champagne ring-1 ring-champagne/30 ring-offset-1 ring-offset-obsidian" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShadeSelector;
