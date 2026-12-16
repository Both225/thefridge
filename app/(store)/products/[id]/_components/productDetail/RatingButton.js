function RatingButton({ onClick, isAuth }) {
  return (
    <button
      onClick={onClick}
      className={`text-[1.4rem] text-primary underline cursor-pointer ${isAuth ? "block" : "hidden"}`}
    >
      rate?
    </button>
  );
}

export default RatingButton;
