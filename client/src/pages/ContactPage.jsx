import { motion } from 'framer-motion';
import { Mail, Instagram, Clock } from 'lucide-react';
import { SUPPORT_EMAIL } from '../utils/constants';

const CHANNELS = [
  {
    icon: Mail,
    title: 'Email Us',
    body: 'For orders, returns and anything else — include your order ID for the fastest help.',
    action: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    icon: Instagram,
    title: 'DM on Instagram',
    body: 'Quick questions, product advice, or just to say hello — our DMs are open.',
    action: '@siriskin.in',
    href: 'https://www.instagram.com/siriskin.in',
  },
  {
    icon: Clock,
    title: 'Response Time',
    body: 'We personally read and answer every message.',
    action: 'Within 24 hours',
    href: null,
  },
];

const ContactPage = () => (
  <div className="min-h-screen bg-obsidian pt-24">
    <div className="text-center py-16 px-6 border-b border-champagne/10">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-champagne mb-4">We're Here</p>
        <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">Contact Us</h1>
        <p className="font-jost text-stone text-sm max-w-lg mx-auto">
          A question about your order, our rituals, or your skin — we'd love to hear from you.
        </p>
      </motion.div>
    </div>

    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {CHANNELS.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-midnight border border-champagne/10 p-6 text-center flex flex-col"
          >
            <c.icon size={20} className="text-champagne mx-auto mb-4" />
            <p className="font-cormorant text-ivory text-xl mb-2">{c.title}</p>
            <p className="font-jost text-stone text-xs leading-relaxed mb-4 flex-1">{c.body}</p>
            {c.href ? (
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-jost text-[11px] tracking-[0.15em] uppercase text-champagne border-b border-champagne/40 pb-0.5 hover:border-champagne transition-colors self-center"
              >
                {c.action}
              </a>
            ) : (
              <span className="font-jost text-[11px] tracking-[0.15em] uppercase text-champagne self-center">{c.action}</span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="text-center bg-midnight border border-champagne/10 p-8">
        <p className="font-cormorant text-champagne text-2xl mb-3">✦ Before you write</p>
        <p className="font-jost text-stone text-sm max-w-md mx-auto">
          Many questions are already answered in our FAQ — shipping times, returns, refunds, and Siri Rewards.
        </p>
      </div>
    </div>
  </div>
);

export default ContactPage;
