import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';

const StarRating = ({ rating = 0, count, size = 14, className = '' }) => {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(rating);
    const partial = !filled && i < rating;
    return { filled, partial };
  });

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center gap-0.5">
        {stars.map(({ filled, partial }, i) => (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="text-stone/30 fill-stone/10" strokeWidth={1} />
            {(filled || partial) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: filled ? '100%' : `${(rating % 1) * 100}%` }}
              >
                <Star size={size} className="text-champagne fill-champagne" strokeWidth={1} />
              </span>
            )}
          </span>
        ))}
      </div>
      {count !== undefined && (
        <span className="text-stone font-jost text-[11px] ml-0.5">({count.toLocaleString()})</span>
      )}
    </div>
  );
};

export default StarRating;
