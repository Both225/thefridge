import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { X } from "lucide-react";

import { updateReview } from "@/app/_services/product_review/reviewService";

import RatingStar from "./RatingStar";

function RatedModal({ onClose, value, comment, productId, userId }) {
  const [isEdit, setIsEdit] = useState(false);
  const router = useRouter();

  const [updateRate, setUpdateRate] = useState(null);
  const [updateComment, setUpdateComment] = useState(comment);

  async function handleUpdate(e) {
    e.preventDefault();

    await updateReview(productId, userId, {
      rate: updateRate || value,
      comment: updateComment,
    });

    if (isEdit === true) {
      onClose();
      toast.success("Update rate successfully!");
      router.refresh();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[45rem] rounded-2xl bg-white p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 cursor-pointer text-gray-500 hover:text-gray-900"
        >
          <X size={22} />
        </button>

        {/* Title */}
        <h2 className="text-[] font-semibold text-gray-800">
          Product already rated
        </h2>

        <p className="mt-2 text-gray-500">
          You have already rated this product
        </p>

        {/* Rating stars */}
        <RatingStar
          value={updateRate ?? value}
          disabled={!isEdit}
          allowHalf={false}
          onChange={(value) => setUpdateRate(value)}
        />

        {/* Review */}
        <form onSubmit={handleUpdate}>
          <label className="mt-6 block font-medium text-gray-700">
            You have commented on this product before
          </label>

          <textarea
            disabled={!isEdit}
            value={isEdit ? updateComment : comment}
            onChange={(e) => setUpdateComment(e.target.value)}
            placeholder="Share your experience with this product..."
            rows={4}
            className="mt-2 w-full resize-none rounded-lg border border-gray-300 p-4 outline-none focus:border-primary"
          />

          {/* Submit */}
          {isEdit ? (
            <button
              key="confirm"
              type="submit"
              disabled={value === 0}
              className="mt-5 w-full rounded-lg bg-primary py-3 font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm update
            </button>
          ) : (
            <button
              key="edit"
              type="button"
              disabled={value === 0}
              className="mt-5 w-full rounded-lg bg-primary py-3 font-medium text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={(e) => {
                e.preventDefault();
                setIsEdit(true);
              }}
            >
              Update rate
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default RatedModal;
