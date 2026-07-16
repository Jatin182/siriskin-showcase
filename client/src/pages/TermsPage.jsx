import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="font-cormorant text-ivory text-2xl mb-3">{title}</h2>
    <div className="font-jost text-stone text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const TermsPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    <div className="text-center py-16 px-6 border-b border-champagne/10">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Legal</p>
        <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">Terms of Service</h1>
        <p className="font-jost text-stone text-xs">Last updated: July 2026</p>
      </motion.div>
    </div>

    <div className="max-w-2xl mx-auto px-6 py-16">
      <Section title="About SIRISKIN">
        <p>SIRISKIN is an Indian luxury skincare brand. By using this website and placing an order, you agree to these terms.</p>
      </Section>

      <Section title="Orders & Pricing">
        <p>All prices are listed in Indian Rupees (₹) and include applicable taxes. An order is confirmed once payment is completed (or, for Cash on Delivery, once the order is placed). We reserve the right to cancel and fully refund any order — for example, in the rare case of a pricing error or stock issue.</p>
      </Section>

      <Section title="Shipping, Returns & Refunds">
        <p>Shipping timelines, return eligibility and refund processing are described in our <Link to="/shipping" className="text-champagne hover:underline">Shipping & Returns policy</Link>, which forms part of these terms.</p>
      </Section>

      <Section title="Siri Rewards">
        <p>Siri Points are a loyalty benefit, carry no cash value, and cannot be transferred or sold. Points are credited when an order is placed and may be reversed if the order is cancelled or refunded. Programme terms may evolve as SIRISKIN grows — we'll always announce changes in advance.</p>
      </Section>

      <Section title="Product Information">
        <p>Our products are cosmetic formulations, not medical treatments. Always patch-test new skincare, and consult a dermatologist for specific skin conditions. Individual results vary.</p>
      </Section>

      <Section title="Accounts">
        <p>You are responsible for keeping your account credentials confidential. If you suspect unauthorised access, change your password immediately from your account page — every credential change is recorded in your account's security log.</p>
      </Section>

      <Section title="Intellectual Property">
        <p>All content on this site — the SIRISKIN name, formulas, photography, and copy — belongs to SIRISKIN and may not be reproduced without written permission.</p>
      </Section>

      <div className="text-center bg-midnight border border-champagne/10 p-8">
        <p className="font-jost text-stone text-xs">
          Questions about these terms? <Link to="/contact" className="text-champagne hover:underline">Contact us</Link>.
        </p>
      </div>
    </div>
  </div>
);

export default TermsPage;
