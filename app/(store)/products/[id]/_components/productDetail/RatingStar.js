import { Rate } from "antd";

function RatingStar({ value, disabled = true, onChange }) {
  return <Rate disabled={disabled} defaultValue={value} onChange={onChange} />;
}

export default RatingStar;
