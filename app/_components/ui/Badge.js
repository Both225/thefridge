function Badge({ text, bgColour, textColour, fontSize = "12px" }) {
  return (
    <p
      style={{
        backgroundColor: bgColour,
        color: textColour,
        fontSize: fontSize,
      }}
      className="px-2 py-1  font-medium rounded-xl text-black max-w-max whitespace-nowrap"
    >
      {text}
    </p>
  );
}

export default Badge;
