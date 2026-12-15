import FirstRate from "./FirstRate";
import RatedModal from "./RatedModal";

function RatingModal({
  onClose,
  productId,
  userId,
  rated,
  value,
  comment,
  onRefresh,
}) {
  return (
    <>
      {rated ? (
        <RatedModal
          onClose={onClose}
          value={value}
          comment={comment}
          productId={productId}
          userId={userId}
          onRefresh={onRefresh}
        />
      ) : (
        <FirstRate onClose={onClose} productId={productId} userId={userId} />
      )}
    </>
  );
}

export default RatingModal;
