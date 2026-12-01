import { Star } from 'lucide-react';

export default function RatingStars({ rating = 0, showNumeric = true }) {
  const numeric = Math.max(0, Math.min(5, Number(rating) || 0));
  const fullStars = Math.round(numeric);

  return (
    <div className="rating-stars" aria-label={`Rated ${numeric.toFixed(1)} out of 5`}>
      <span className="rating-stars__icons" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= fullStars ? 'star-filled' : 'star-empty'}
            fill={star <= fullStars ? 'currentColor' : 'none'}
          />
        ))}
      </span>
      {showNumeric && <span className="rating-stars__value">{numeric.toFixed(1)}</span>}
    </div>
  );
}
