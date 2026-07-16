import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, PackageCheck, RotateCcw, Banknote } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Truck, title: 'Free Shipping', body: 'On every order above ₹999, anywhere in India.' },
  { icon: PackageCheck, title: 'Dispatched in 24–48h', body: 'Orders leave our studio within two business days.' },
  { icon: RotateCcw, title: '7-Day Returns', body: 'Unopened products, returned hassle-free.' },
  { icon: Banknote, title: 'Fast Refunds', body: 'Back to your payment method in 5–7 business days.' },
];

const Section = ({ title, children }) => (
  <div className="mb-12">
    <h2 className="font-cormorant text-ivory text-2xl mb-4">{title}</h2>
    <div className="font-jost text-stone text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const ShippingReturnsPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    <div className="text-center py-16 px-6 border-b border-champagne/10">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Help</p>
        <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">Shipping & Returns</h1>
        <p className="font-jost text-stone text-sm max-w-lg mx-auto">
          Simple, transparent policies — the way it should be.
        </p>
      </motion.div>
    </div>

    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-midnight border border-champagne/10 p-5 text-center"
          >
            <h.icon size={18} className="text-champagne mx-auto mb-3" />
            <p className="font-cormorant text-ivory text-base mb-1">{h.title}</p>
            <p className="font-jost text-stone text-[11px] leading-relaxed">{h.body}</p>
          </motion.div>
        ))}
      </div>

      <Section title="Shipping">
        <p>All orders are dispatched from our studio within 24–48 hours of being placed (business days).</p>
        <ul className="space-y-2 list-none">
          <li>✦ <span className="text-ivory">Metro cities:</span> 3–7 business days after dispatch</li>
          <li>✦ <span className="text-ivory">Rest of India:</span> 5–10 business days after dispatch</li>
          <li>✦ <span className="text-ivory">Shipping fee:</span> Free above ₹999 · ₹149 below ₹999</li>
          <li>✦ <span className="text-ivory">Cash on Delivery:</span> available with a ₹49 handling charge</li>
        </ul>
        <p>You can follow your order anytime from <Link to="/account/orders" className="text-champagne hover:underline">Account → Orders</Link>.</p>
      </Section>

      <Section title="Returns">
        <p>We accept returns of <span className="text-ivory">unopened and unused products within 7 days of delivery</span>. For hygiene and safety reasons, opened or used skincare products cannot be returned.</p>
        <p>If your order arrives <span className="text-ivory">damaged, defective, or incorrect</span>, contact us within 48 hours of delivery with photos of the product and packaging — we'll arrange a replacement or a full refund, whichever you prefer.</p>
        <p>To start a return, reach us via the <Link to="/contact" className="text-champagne hover:underline">Contact page</Link> with your order ID.</p>
      </Section>

      <Section title="Refunds">
        <p>Once your return is received and inspected, your refund is issued within <span className="text-ivory">5–7 business days</span> to the original payment method.</p>
        <p>For Cash on Delivery orders, refunds are processed via UPI or bank transfer — we'll collect the details when the return is approved.</p>
      </Section>

      <Section title="Order Cancellation">
        <p>Orders can be cancelled free of charge from <Link to="/account/orders" className="text-champagne hover:underline">Account → Orders</Link> any time before they are shipped. Once shipped, an order can no longer be cancelled but may be eligible for a return after delivery.</p>
      </Section>

      <div className="text-center bg-midnight border border-champagne/10 p-8">
        <p className="font-cormorant text-ivory text-2xl mb-2">Need help with an order?</p>
        <p className="font-jost text-stone text-xs mb-6">We usually reply within 24 hours.</p>
        <Link to="/contact" className="btn-luxury btn-luxury-gold text-[10px] px-8">CONTACT US</Link>
      </div>
    </div>
  </div>
);

export default ShippingReturnsPage;
