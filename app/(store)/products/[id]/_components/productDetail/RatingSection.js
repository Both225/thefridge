"use client";

import { useState } from "react";

import { Star } from "lucide-react";

import RatingButton from "./RatingButton";
import RatingModal from "./RatingModal";

function RatingSection({ productId, userId, ratingAverage, review }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const userIdList = review.map((r) => r.user_id);

  const produceUserRated = review.filter((p) => p.user_id === userId);

  const alreadyRate = userIdList.includes(userId);

  const { rating, comment } = produceUserRated[0] || {};

  return (
    <section className=" leading-none items-start">
      {!ratingAverage ? (
        <div>
          <p className="text-[1.4rem] text-weak">
            This product doesn&apos;t have any rate yet
          </p>
          <RatingButton
            onClick={() => setIsModalOpen(!isModalOpen)}
            isAuth={userId}
          />
        </div>
      ) : (
        <div className="gap-2 flex items-end">
          <Star stroke="#FACC15" fill="#FACC15" size={18} />
          <p className="text-[1.4rem]">{ratingAverage}</p>
          <RatingButton onClick={() => setIsModalOpen(!isModalOpen)} />
        </div>
      )}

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
