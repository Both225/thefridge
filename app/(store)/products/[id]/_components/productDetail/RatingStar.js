import { Rate } from "antd";

function RatingStar({ value, disabled = true }) {
  return <Rate disabled={disabled} defaultValue={value} />;
}

export default RatingStar;
