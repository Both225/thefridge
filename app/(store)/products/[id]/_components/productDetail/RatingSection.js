"use client";

import { useState } from "react";

import RatingStar from "./RatingStar";
import RatingButton from "./RatingButton";
import RatingModal from "./RatingModal";

function RatingSection({ review, productId, userId }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { rating } = review || {};

  return (
    <section className="flex gap-4 items-end leading-none">
      {!rating ? (
        <p className="text-[1.4rem] text-weak">no rating</p>
      ) : (
        <RatingStar value={rating} />
      )}
      <RatingButton onClick={() => setIsModalOpen(!isModalOpen)} />
      {isModalOpen && (
        <RatingModal
          onClose={() => setIsModalOpen(!isModalOpen)}
          productId={productId}
          userId={userId}
        />
      )}
    </section>
  );
}

export default RatingSection;
