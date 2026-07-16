import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();

  const STEPS = [
    { label: 'Order Confirmed', done: true },
    { label: 'Processing', done: false },
    { label: 'Shipped', done: false },
    { label: 'Delivered', done: false },
  ];

  return (
    <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center px-4 py-16">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="text-center max-w-lg"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-16 h-16 rounded-full bg-champagne/10 border border-champagne/30 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={30} className="text-champagne" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Thank You</p>
          <h1 className="font-cormorant text-ivory text-4xl md:text-5xl font-light mb-4">Order Confirmed ✦</h1>
          <p className="font-jost text-stone text-sm leading-relaxed mb-2">
            Your order <span className="text-ivory font-medium">{orderId}</span> has been placed successfully.
          </p>
          <p className="font-jost text-stone text-sm mb-8">
            You'll receive a confirmation email with tracking details shortly.
          </p>
        </motion.div>

        {/* Progress tracker */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-midnight border border-champagne/10 p-6 mb-8"
        >
          <div className="flex items-center justify-between relative">
            <div className="absolute top-4 left-0 right-0 h-px bg-champagne/10" />
            {STEPS.map((s, i) => (
              <div key={s.label} className="flex flex-col items-center gap-2 relative z-10">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] ${s.done ? 'border-champagne bg-champagne text-obsidian' : 'border-stone/20 bg-midnight text-stone'}`}>
                  {s.done ? '✓' : i + 1}
                </div>
                <span className={`font-jost text-[9px] tracking-wide ${s.done ? 'text-champagne' : 'text-stone/50'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Link to="/account/orders" className="btn-luxury btn-luxury-outline text-[10px] px-8">
            TRACK ORDER
          </Link>
          <Link to="/shop" className="btn-luxury btn-luxury-gold text-[10px] px-8">
            CONTINUE SHOPPING
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default OrderConfirmationPage;
