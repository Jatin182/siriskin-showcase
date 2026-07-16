const ITEMS = [
  'MADE IN INDIA', 'INDIA-FIRST SKINCARE', 'AYURVEDA MEETS SCIENCE',
  'CRUELTY FREE', 'CLEAN INGREDIENTS', 'LUXURY FOR ALL', 'FREE SHIPPING ₹999+',
];

const MarqueeBar = () => (
  <div className="bg-obsidian border-y border-champagne/10 py-3 overflow-hidden group">
    <div className="flex whitespace-nowrap animate-marquee group-hover:pause">
      {[...ITEMS, ...ITEMS].map((item, i) => (
        <span key={i} className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne/80 px-6 flex-shrink-0">
          {item}
          <span className="ml-6 text-champagne">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default MarqueeBar;
