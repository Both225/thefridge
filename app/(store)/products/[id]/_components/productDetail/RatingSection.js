"use client";

import { useState } from "react";

import RatingStar from "./RatingStar";
import RatingButton from "./RatingButton";
import RatingModal from "./RatingModal";

function RatingSection({ productId, userId, ratingAverage }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="flex flex-col gap-2 leading-none items-start">
      {!ratingAverage ? (
        <p className="text-[1.4rem] text-weak">
          This product doesn&apos;t have any rate yet
        </p>
      ) : (
        <div className="gap-4 flex items-end">
          <RatingStar value={ratingAverage} />
          <p className="text-[1.4rem]">{ratingAverage}</p>
        </div>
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
