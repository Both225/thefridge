"use client";

import { useState } from "react";

import RatingStar from "./RatingStar";
import RatingButton from "./RatingButton";
import RatingModal from "./RatingModal";

function RatingSection({ review }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { rating, comment } = review;

  return (
    <section className="flex gap-4 items-end leading-none">
      <RatingStar value={rating} />
      <RatingButton onClick={() => setIsModalOpen(!isModalOpen)} />
      {isModalOpen && (
        <RatingModal onClose={() => setIsModalOpen(!isModalOpen)} />
      )}
    </section>
  );
}

export default RatingSection;
