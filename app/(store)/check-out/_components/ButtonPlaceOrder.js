function ButtonPlaceOrder({ text, onClick }) {
  return (
    <button
      type="submit"
      onClick={onClick}
      className={`cursor-pointer text-[1.4rem] font-medium bg-primary text-white rounded-lg hover:bg-primary-strong transition-colors duration-150 px-4 py-2 w-full`}
    >
      {text}
    </button>
  );
}

export default ButtonPlaceOrder;
