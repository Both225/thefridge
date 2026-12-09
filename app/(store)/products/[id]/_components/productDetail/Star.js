"use client";

import { Star as StarIcon } from "lucide-react";
import { useState } from "react";

function Star() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const activeRating = hoverRating || rating;

  return (
    <div className="flex gap-4">
      {[1, 2, 3, 4, 5, 6].map((star) => {
        <StarIcon
          key={star}
          size={20}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          onClick={() => setRating(star)}
          stroke="#FACC22"
          className={`cursor-pointer transition-colors duration-200 ${
            star <= activeRating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-transparent text-gray-400"
          }`}
        />;
      })}
    </div>
  );
}

export default Star;
