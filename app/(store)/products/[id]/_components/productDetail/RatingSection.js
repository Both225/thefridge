"use client";

import { useState } from "react";

import RatingStar from "./RatingStar";
import RatingButton from "./RatingButton";
import RatingModal from "./RatingModal";

function RatingSection({ productId, userId, ratingAverage, review }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const userIdList = review.map((r) => r.user_id);

  const produceUserRated = review.filter((p) => p.user_id === userId);

  const alreadyRate = userIdList.includes(userId);

  const { rating, comment } = produceUserRated[0] || {};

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
          rated={alreadyRate}
          value={rating}
          comment={comment}
        />
      )}
    </section>
  );
}

export default RatingSection;
