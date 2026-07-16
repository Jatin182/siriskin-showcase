import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { REWARD_TIERS } from '../utils/constants';

const PERKS = [
  { icon: '✦', title: 'Earn Points', body: '1 Siri Point for every ₹1 spent — credited instantly when your order is placed. Obsidian Elite members earn 2 Points per ₹1.' },
  { icon: '◆', title: 'Exclusive Rewards', body: 'Redeem points for free products, early access launches, and invite-only events.' },
  { icon: '♛', title: 'Tier Benefits', body: 'Unlock Obsidian Elite for double points, free express shipping, birthday gifts, and dedicated support.' },
];

const HOW_IT_WORKS = [
  { step: '01', label: 'Create an Account', body: 'Sign up free to start earning on your very first order.' },
  { step: '02', label: 'Shop & Earn', body: 'Every rupee you spend becomes a Siri Point, automatically added to your balance.' },
  { step: '03', label: 'Redeem Anytime', body: 'Use points at checkout for discounts, free products, or exclusive experiences.' },
];

const RewardsPage = () => {
  const { user, isAuthenticated, refreshProfile } = useAuthStore();

  // Pull the latest balance from the server whenever the page opens
  useEffect(() => {
    if (isAuthenticated) refreshProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const points = user?.points || 0;
  const currentTier = REWARD_TIERS.find(t => points >= t.min && points <= t.max) || REWARD_TIERS[0];
  const nextTier = REWARD_TIERS[REWARD_TIERS.indexOf(currentTier) + 1];
  const progress = nextTier ? Math.min(((points - currentTier.min) / (nextTier.min - currentTier.min)) * 100, 100) : 100;

  return (
    <div className="min-h-screen bg-obsidian pt-24">
      {/* Hero */}
      <div className="relative py-20 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #4A1528 0%, #12101A 60%, #0A0A0A 100%)' }}>
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A96E' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10 max-w-2xl mx-auto px-6">
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Loyalty Programme</p>
          <h1 className="font-cormorant text-ivory text-5xl md:text-6xl font-light mb-4">Siri Rewards</h1>
          <p className="font-jost text-stone text-sm leading-relaxed">Every purchase earns you Siri Points. Redeem for exclusive rewards, free products, and VIP experiences.</p>
        </motion.div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-8 py-16">
        {/* Member dashboard or CTA */}
        {isAuthenticated ? (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="bg-midnight border border-champagne/15 p-8 mb-16 max-w-2xl mx-auto text-center">
            <p className="font-jost text-[9px] tracking-[0.2em] uppercase text-champagne mb-2">Your Balance</p>
            <p className="font-cormorant text-ivory text-6xl mb-1" style={{ color: currentTier.color }}>{points.toLocaleString()}</p>
            <p className="font-jost text-stone text-xs mb-5">Siri Points</p>

            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="font-jost text-[10px] tracking-widest uppercase" style={{ color: currentTier.color }}>
                {currentTier.icon} {currentTier.name}
              </span>
            </div>

            {nextTier && (
              <div className="mt-4 max-w-xs mx-auto">
                <div className="flex justify-between font-jost text-[10px] text-stone mb-1.5">
                  <span>{points} pts</span>
                  <span>{nextTier.min} pts to {nextTier.name}</span>
                </div>
                <div className="h-1 bg-champagne/10 rounded-full overflow-hidden">
                  <div className="h-full bg-champagne rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <p className="font-cormorant text-ivory text-3xl mb-4">Start Earning Today</p>
            <p className="font-jost text-stone text-sm mb-6">Create a free account to earn Siri Points on every purchase.</p>
            <Link to="/" className="btn-luxury btn-luxury-gold text-[10px] px-10">JOIN FREE</Link>
          </motion.div>
        )}

        {/* Tiers */}
        <div className="mb-16">
          <h2 className="font-cormorant text-ivory text-3xl text-center mb-8 font-light">Membership Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REWARD_TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-midnight border p-6 ${points >= tier.min && points <= tier.max ? 'border-champagne/40' : 'border-champagne/10'}`}
              >
                <p className="font-cormorant text-3xl mb-1" style={{ color: tier.color }}>{tier.icon} {tier.name}</p>
                <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone mb-4">
                  {tier.max === Infinity ? `${tier.min.toLocaleString()}+ pts` : `${tier.min.toLocaleString()}–${tier.max.toLocaleString()} pts`}
                </p>
                <ul className="space-y-2">
                  {[
                    tier.earnRate === 2 ? 'Earn 2 pts per ₹1 — double points' : 'Earn 1 pt per ₹1',
                    i >= 1 && 'Free standard shipping always',
                    i >= 1 && 'Birthday gift',
                    i >= 2 && 'Free express shipping always',
                    i >= 2 && 'Early access to launches',
                    i >= 2 && 'Dedicated Siri Concierge',
                  ].filter(Boolean).map(perk => (
                    <li key={perk} className="flex items-start gap-2">
                      <span className="text-champagne text-[10px] mt-0.5">✦</span>
                      <span className="font-jost text-stone text-xs">{perk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="mb-16">
          <h2 className="font-cormorant text-ivory text-3xl text-center mb-10 font-light">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-cormorant text-champagne text-5xl mb-4 opacity-40">{item.step}</p>
                <p className="font-cormorant text-ivory text-xl mb-2">{item.label}</p>
                <p className="font-jost text-stone text-xs leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Perks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PERKS.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-midnight border border-champagne/10 p-6"
            >
              <p className="text-champagne text-2xl mb-3">{perk.icon}</p>
              <p className="font-cormorant text-ivory text-xl mb-2">{perk.title}</p>
              <p className="font-jost text-stone text-xs leading-relaxed">{perk.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;
