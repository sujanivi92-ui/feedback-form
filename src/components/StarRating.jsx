import { useState } from 'react';

const StarRating = ({ rating, onRatingChange, disabled = false }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const handleStarClick = (starValue) => {
    if (!disabled) {
      onRatingChange(starValue);
    }
  };

  const handleStarHover = (starValue) => {
    if (!disabled) {
      setHoverRating(starValue);
    }
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const getStarText = (rating) => {
    const ratings = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Very Good',
      5: 'Excellent'
    };
    return ratings[rating] || 'Select Rating';
  };

  return (
    <div className="rating-section">
      <div className="rating-label">How would you rate your experience?</div>
      <div 
        className="star-rating"
        onMouseLeave={handleMouseLeave}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${(hoverRating || rating) >= star ? 'active' : ''}`}
            onClick={() => handleStarClick(star)}
            onMouseEnter={() => handleStarHover(star)}
            style={{ cursor: disabled ? 'default' : 'pointer' }}
          >
            ★
          </span>
        ))}
      </div>
      <div className="rating-text">
        {getStarText(hoverRating || rating)}
      </div>
    </div>
  );
};

export default StarRating;