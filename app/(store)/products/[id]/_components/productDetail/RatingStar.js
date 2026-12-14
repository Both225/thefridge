import { Rate } from "antd";

function RatingStar({ value, disabled = true, onChange, allowHalf = true }) {
  return (
    <Rate
      disabled={disabled}
      defaultValue={value}
      onChange={onChange}
      allowHalf={allowHalf}
    />
  );
}

export default RatingStar;
