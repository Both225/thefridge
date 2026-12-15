import { Rate } from "antd";

function RatingStar({ value, disabled = true, onChange, allowHalf = true }) {
  return (
    <Rate
      disabled={disabled}
      value={value}
      onChange={onChange}
      allowHalf={allowHalf}
    />
  );
}

export default RatingStar;
