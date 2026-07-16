import { cn } from '../../utils/cn';

const BADGE_STYLES = {
  Bestseller: 'badge-bestseller',
  New: 'badge-new',
  Limited: 'badge-limited',
  'Award Winner': 'badge-award',
};

const Badge = ({ label, className = '' }) => {
  if (!label) return null;
  return (
    <span className={cn('badge-luxury', BADGE_STYLES[label] || 'badge-bestseller', className)}>
      {label}
    </span>
  );
};

export default Badge;
