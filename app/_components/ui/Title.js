function Title({ text }) {
  return (
    <p
      className={`text-[2rem]  font-semibold leading-[2.8rem] sm:text-[2.2rem] lg:text-[2.4rem] mb-4`}
    >
      {text}
    </p>
  );
}

export default Title;
