function RatingButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-[1.4rem] text-primary underline cursor-pointer"
    >
      rate?
    </button>
  );
}

export default RatingButton;
