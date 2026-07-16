import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    section: 'Orders & Shipping',
    items: [
      {
        q: 'How long does delivery take?',
        a: 'Orders are dispatched within 24–48 hours. Delivery typically takes 3–7 business days for metro cities and 5–10 business days for the rest of India.',
      },
      {
        q: 'How much does shipping cost?',
        a: 'Shipping is free on all orders above ₹999. For orders below ₹999, a flat shipping fee of ₹149 applies. Cash on Delivery orders carry an additional ₹49 handling charge.',
      },
      {
        q: 'How do I track my order?',
        a: 'Sign in and visit Account → Orders to see the live status of every order. You will also receive an order confirmation the moment your order is placed.',
      },
      {
        q: 'Can I cancel my order?',
        a: 'Yes — as long as your order has not been shipped, you can cancel it from Account → Orders. Once an order is shipped or delivered it can no longer be cancelled, but you may be eligible for a return.',
      },
    ],
  },
  {
    section: 'Payments',
    items: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept UPI, credit and debit cards, and net banking — all processed securely through Razorpay. Cash on Delivery is also available with a ₹49 handling charge.',
      },
      {
        q: 'Is it safe to pay on SIRISKIN?',
        a: 'Absolutely. Payments are processed by Razorpay, India\'s leading payment gateway, over a 256-bit SSL encrypted connection. We never see or store your card details.',
      },
    ],
  },
  {
    section: 'Returns & Refunds',
    items: [
      {
        q: 'What is your return policy?',
        a: 'Unopened and unused products can be returned within 7 days of delivery. For hygiene and safety reasons, opened or used skincare products cannot be returned unless they arrived damaged or defective.',
      },
      {
        q: 'I received a damaged or wrong item. What do I do?',
        a: 'We\'re sorry! Contact us within 48 hours of delivery with photos of the product and packaging, and we\'ll arrange a replacement or full refund — whichever you prefer.',
      },
      {
        q: 'When will I get my refund?',
        a: 'Refunds are issued to your original payment method within 5–7 business days after the returned item is received and inspected. COD refunds are processed via UPI or bank transfer.',
      },
    ],
  },
  {
    section: 'Siri Rewards',
    items: [
      {
        q: 'How do Siri Points work?',
        a: 'You earn 1 Siri Point for every ₹1 you spend, credited instantly when your order is placed. Obsidian Elite members (20,000+ points) earn double — 2 Points per ₹1.',
      },
      {
        q: 'What are the membership tiers?',
        a: 'Radiance (0–4,999 points), Gold Veil (5,000–19,999 points) and Obsidian Elite (20,000+ points). Higher tiers unlock free shipping, birthday gifts, early access and a dedicated concierge.',
      },
    ],
  },
  {
    section: 'Products',
    items: [
      {
        q: 'Are SIRISKIN products cruelty-free?',
        a: 'Yes — 100%. We never test on animals, and every product is proudly made in India.',
      },
      {
        q: 'How do I know which products suit my skin?',
        a: 'Take our free Skin Quiz — it identifies your skin type and top concern, saves them to your profile, and points you to the right ritual.',
      },
    ],
  },
];

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-champagne/10">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-jost text-ivory text-sm">{q}</span>
        <ChevronDown size={14} className={`text-champagne shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-60 pb-5' : 'max-h-0'}`}>
        <p className="font-jost text-stone text-xs leading-relaxed pr-8">{a}</p>
      </div>
    </div>
  );
};

const FAQPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    <div className="text-center py-16 px-6 border-b border-champagne/10">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Help</p>
        <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">Frequently Asked Questions</h1>
        <p className="font-jost text-stone text-sm max-w-lg mx-auto">
          Everything you need to know about ordering, shipping, returns and rewards.
        </p>
      </motion.div>
    </div>

    <div className="max-w-2xl mx-auto px-6 py-16">
      {FAQS.map(group => (
        <div key={group.section} className="mb-12">
          <h2 className="font-jost text-[10px] tracking-[0.25em] uppercase text-champagne mb-2">{group.section}</h2>
          {group.items.map(item => <FAQItem key={item.q} {...item} />)}
        </div>
      ))}

      <div className="text-center bg-midnight border border-champagne/10 p-8 mt-4">
        <p className="font-cormorant text-ivory text-2xl mb-2">Still have a question?</p>
        <p className="font-jost text-stone text-xs mb-6">We usually reply within 24 hours.</p>
        <Link to="/contact" className="btn-luxury btn-luxury-gold text-[10px] px-8">CONTACT US</Link>
      </div>
    </div>
  </div>
);

export default FAQPage;
