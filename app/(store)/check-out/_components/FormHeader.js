import { Switch } from "antd";

import Title from "@/app/_components/ui/Title";

function FormHeader() {
  return (
    <div className="flex justify-between items-end text-[1.4rem]">
      <Title text={"Your order"} />
      <div className="flex gap-4 items-center">
        <p>Use existing data</p>
        <Switch size="small" />
      </div>
    </div>
  );
}

export default FormHeader;
