function InputField({
  value,
  onChange,
  placeholder,
  label,
  id,
  type = "text",
  name,
  required = true,
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[1.4rem] text-primary font-medium" htmlFor={id}>
        {label}
      </label>
      <input
        name={name}
        id={id}
        value={value}
        onChange={(e) => onChange(e)}
        placeholder={placeholder}
        type={type}
        required={required}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
    </div>
  );
}

export default InputField;
