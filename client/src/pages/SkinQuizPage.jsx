import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const TOAST = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const QUESTIONS = [
  {
    q: 'How does your skin feel mid-day?',
    options: [
      { label: 'Tight and dry', value: 'dry' },
      { label: 'Balanced and comfortable', value: 'normal' },
      { label: 'Oily all over', value: 'oily' },
      { label: 'Oily T-zone, dry cheeks', value: 'combination' },
    ],
  },
  {
    q: 'What is your primary skin concern?',
    options: [
      { label: 'Dullness & uneven tone', value: 'brightening' },
      { label: 'Fine lines & aging', value: 'anti-aging' },
      { label: 'Acne & breakouts', value: 'acne' },
      { label: 'Dehydration', value: 'hydration' },
    ],
  },
  {
    q: 'How would you describe your complexion?',
    options: [
      { label: 'Fair (NC10–NC15)', value: 'fair' },
      { label: 'Medium (NC20–NC30)', value: 'medium' },
      { label: 'Tan (NC35–NC42)', value: 'tan' },
      { label: 'Deep (NC45–NC50)', value: 'deep' },
    ],
  },
  {
    q: 'What is your skincare experience level?',
    options: [
      { label: 'Beginner — just basics', value: 'beginner' },
      { label: 'Intermediate — regular routine', value: 'intermediate' },
      { label: 'Advanced — actives & layering', value: 'advanced' },
      { label: 'Expert — I know my ingredients', value: 'expert' },
    ],
  },
];

const RESULTS = {
  dry: { type: 'Dry', tagline: 'Deeply nourishing, barrier-first', category: 'skincare' },
  normal: { type: 'Normal', tagline: 'Maintain your glow with actives', category: 'skincare' },
  oily: { type: 'Oily', tagline: 'Mattify, refine, and clarify', category: 'skincare' },
  combination: { type: 'Combination', tagline: 'Balance and targeted treatments', category: 'skincare' },
};

const SkinQuizPage = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const { isAuthenticated, updateUser } = useAuthStore();

  const select = (value) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (step < QUESTIONS.length - 1) {
      setTimeout(() => setStep(s => s + 1), 300);
    } else {
      const skinType = newAnswers[0] || 'normal';
      setResult(RESULTS[skinType] || RESULTS.normal);
      // Save the result to the signed-in user's skin profile
      if (isAuthenticated) {
        authService.updateProfile({ skinType, skinConcerns: [newAnswers[1]].filter(Boolean) })
          .then(res => {
            updateUser(res.data.data);
            toast.success('Saved to your skin profile ✦', TOAST);
          })
          .catch(() => {});
      }
    }
  };

  const restart = () => { setStep(0); setAnswers([]); setResult(null); };

  const progress = ((step + (result ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-obsidian pt-24 flex flex-col items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg w-full"
      >
        <div className="text-center mb-10">
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Personalize</p>
          <h1 className="font-cormorant text-ivory text-4xl md:text-5xl font-light">Skin Quiz</h1>
        </div>

        {/* Progress bar */}
        {!result && (
          <div className="mb-8">
            <div className="flex justify-between font-jost text-[10px] text-stone mb-2">
              <span>Question {step + 1} of {QUESTIONS.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-0.5 bg-champagne/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-champagne"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="font-cormorant text-ivory text-2xl text-center mb-8">{QUESTIONS[step].q}</p>
              <div className="grid grid-cols-1 gap-3">
                {QUESTIONS[step].options.map(opt => (
                  <motion.button
                    key={opt.value}
                    onClick={() => select(opt.value)}
                    whileTap={{ scale: 0.98 }}
                    className="border border-champagne/15 p-4 text-left font-jost text-sm text-stone hover:border-champagne/60 hover:text-ivory hover:bg-champagne/5 transition-all"
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="bg-midnight border border-champagne/15 p-8 mb-6">
                <p className="font-jost text-[10px] tracking-[0.3em] uppercase text-champagne mb-3">Your Skin Type</p>
                <p className="font-cormorant text-ivory text-5xl mb-2">{result.type}</p>
                <p className="font-jost text-stone text-sm mb-6">{result.tagline}</p>
                <div className="space-y-2 text-left mb-6">
                  {['A gentle cleanser morning and evening', 'A hydrating serum with hyaluronic acid', 'A broad-spectrum SPF 50 daily', 'A targeted treatment for your concerns'].map(tip => (
                    <div key={tip} className="flex items-start gap-3">
                      <span className="text-champagne text-[10px] mt-0.5">✦</span>
                      <span className="font-jost text-stone text-xs">{tip}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to={`/shop/${result.category}?skinType=${result.type}`}
                  className="block btn-luxury btn-luxury-gold text-[10px] w-full"
                >
                  SHOP YOUR RITUAL
                </Link>
              </div>
              <button
                onClick={restart}
                className="font-jost text-[10px] tracking-wider text-stone hover:text-champagne transition-colors underline underline-offset-2"
              >
                Retake Quiz
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SkinQuizPage;
