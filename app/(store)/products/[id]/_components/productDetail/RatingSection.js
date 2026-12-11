"use client";

import { useState } from "react";

import RatingStar from "./RatingStar";
import RatingButton from "./RatingButton";
import RatingModal from "./RatingModal";

function RatingSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="flex gap-4 items-end leading-none">
      <RatingStar value={4} />
      <RatingButton onClick={() => setIsModalOpen(!isModalOpen)} />
      {isModalOpen && (
        <RatingModal onClose={() => setIsModalOpen(!isModalOpen)} />
      )}
    </section>
  );
}

export default RatingSection;
