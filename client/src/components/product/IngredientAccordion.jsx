import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const SECTIONS = [
  { key: 'keyBenefits', title: 'Key Benefits', render: (v) => (
    <ul className="space-y-2">
      {v?.map((b, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="text-champagne mt-0.5 text-[10px]">✦</span>
          <span className="font-jost text-stone text-xs leading-relaxed">{b}</span>
        </li>
      ))}
    </ul>
  )},
  { key: 'howToUse', title: 'How to Use', render: (v) => (
    <p className="font-jost text-stone text-xs leading-relaxed whitespace-pre-line">{v}</p>
  )},
  { key: 'ingredients', title: 'Ingredients', render: (v) => (
    <div>
      {v?.hero?.length > 0 && (
        <div className="mb-4">
          <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne mb-2">Hero Actives</p>
          <div className="space-y-2">
            {v.hero.map(h => (
              <div key={h.name || h} className="border border-champagne/15 px-3 py-2">
                <p className="font-jost text-[10px] text-ivory">{h.name || h}</p>
                {h.benefit && <p className="font-jost text-[10px] text-stone mt-0.5">{h.benefit}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
      {v?.full && (
        <div>
          <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne mb-2">Full INCI</p>
          <p className="font-jost text-stone text-[10px] leading-relaxed">{v.full}</p>
        </div>
      )}
    </div>
  )},
];

const AccordionItem = ({ title, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-champagne/10">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="font-jost text-[10px] tracking-[0.2em] uppercase text-ivory">{title}</span>
        {open ? <Minus size={13} className="text-champagne shrink-0" /> : <Plus size={13} className="text-champagne shrink-0" />}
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
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const IngredientAccordion = ({ product }) => (
  <div className="mt-8 border-t border-champagne/10">
    {SECTIONS.map(({ key, title, render }) => product[key] && (
      <AccordionItem key={key} title={title}>
        {render(product[key])}
      </AccordionItem>
    ))}
  </div>
);

export default IngredientAccordion;
