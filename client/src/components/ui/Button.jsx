import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const Button = ({
  children,
  variant = 'gold',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  as: Component = 'button',
  ...props
}) => {
  // Wrap whatever element/component was passed via `as` (e.g. react-router's Link)
  // so it still gets the button's animations — plain "button" reuses the fast path.
  const MotionComponent = useMemo(
    () => (Component === 'button' ? motion.button : motion.create(Component)),
    [Component]
  );
  const base = 'inline-flex items-center justify-center font-jost font-normal uppercase tracking-widest transition-all duration-300 relative overflow-hidden select-none';

  const variants = {
    gold: 'bg-champagne text-obsidian border border-champagne hover:bg-champagne-light hover:border-champagne-light hover:shadow-gold',
    outline: 'bg-transparent text-champagne border border-champagne hover:bg-champagne/8',
    dark: 'bg-obsidian text-champagne border border-champagne/30 hover:border-champagne',
    ghost: 'bg-transparent text-champagne hover:text-champagne-light',
    blush: 'bg-blush text-charcoal border border-blush hover:bg-blush-deep hover:text-ivory',
    danger: 'bg-transparent text-red-400 border border-red-400/40 hover:bg-red-400/10',
  };

  const sizes = {
    sm: 'text-[10px] tracking-[0.18em] px-4 h-9 rounded-full',
    md: 'text-[11px] tracking-[0.2em] px-6 h-12 rounded-full',
    lg: 'text-[12px] tracking-[0.22em] px-8 h-14 rounded-full',
    xl: 'text-[13px] tracking-[0.22em] px-10 h-16 rounded-full',
    square: 'text-[11px] tracking-[0.2em] px-6 h-12',
  };

  const isDisabled = disabled || loading;

  return (
    <MotionComponent
      {...(Component === 'button' ? { type, disabled: isDisabled } : {})}
      onClick={onClick}
      whileTap={isDisabled ? {} : { scale: 0.97 }}
      className={cn(base, variants[variant], sizes[size], isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none', className)}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {children}
        </span>
      ) : children}
    </MotionComponent>
  );
};

export default Button;
