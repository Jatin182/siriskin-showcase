import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SUPPORT_EMAIL } from '../utils/constants';

const Section = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="font-cormorant text-ivory text-2xl mb-3">{title}</h2>
    <div className="font-jost text-stone text-sm leading-relaxed space-y-3">{children}</div>
  </div>
);

const PrivacyPolicyPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    <div className="text-center py-16 px-6 border-b border-champagne/10">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">Legal</p>
        <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">Privacy Policy</h1>
        <p className="font-jost text-stone text-xs">Last updated: July 2026</p>
      </motion.div>
    </div>

    <div className="max-w-2xl mx-auto px-6 py-16">
      <Section title="What We Collect">
        <p>When you create an account or place an order, we collect the information needed to serve you: your name, email address, phone number, shipping address, and order history. If you take the Skin Quiz or set a skin profile, we store your skin type and concerns to personalise recommendations.</p>
      </Section>

      <Section title="How We Use It">
        <p>Your information is used only to process and deliver your orders, manage your account and Siri Rewards balance, respond to your questions, and — if you subscribe — send our newsletter. We never sell your personal data to anyone.</p>
      </Section>

      <Section title="Payments">
        <p>Payments are processed by Razorpay over an encrypted connection. Your card, UPI and banking details go directly to Razorpay — we never see or store them on our servers.</p>
      </Section>

      <Section title="Cookies">
        <p>We use only essential browser storage to keep you signed in, remember your cart, and keep the site working smoothly. We do not use third-party advertising or tracking cookies.</p>
      </Section>

      <Section title="Security">
        <p>Passwords are stored using industry-standard one-way encryption (bcrypt). Sensitive account changes — like password or phone number updates — are recorded in a security log attached to your account so there is always an auditable trail.</p>
      </Section>

      <Section title="Your Rights">
        <p>You can update your details anytime from your account page. To request a copy of your data or delete your account entirely, email us at <a href={`mailto:${SUPPORT_EMAIL}`} className="text-champagne hover:underline">{SUPPORT_EMAIL}</a> and we'll take care of it within 7 days.</p>
      </Section>

      <div className="text-center bg-midnight border border-champagne/10 p-8">
        <p className="font-jost text-stone text-xs">
          Questions about this policy? <Link to="/contact" className="text-champagne hover:underline">Contact us</Link>.
        </p>
      </div>
    </div>
  </div>
);

export default PrivacyPolicyPage;
