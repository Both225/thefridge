"use client";

import { useDispatch } from "react-redux";

import { updateField } from "../../../_redux/features/addressFormSlice";

import Title from "@/app/_components/ui/Title";
import FormSelect from "./FormSelect";
import InputField from "./InputField";

const cityOptions = [
  { value: "phnom-penh", label: "Phnom Penh" },
  { value: "kandal", label: "Kandal" },
  { value: "prey-veng", label: "Prey veng" },
];

const districtOptions = [
  { value: "russey-keo", label: "Russey keo" },
  { value: "chroy-chongva", label: "Chroy chongva" },
  { value: "steung-meanchey", label: "Steung meanchey" },
];

function CheckoutForm() {
  const dispatch = useDispatch();

  function handleChange(e) {
    const { name, value } = e.target;

    dispatch(updateField({ field: name, value }));
  }

  return (
    <div className="bg-surface p-4 rounded-lg shadow-raised">
      <Title text={"Adding shipping address"} />
      <form className="flex flex-col gap-4">
        <InputField
          name={"name"}
          label={"Name"}
          onChange={handleChange}
          placeholder={"Name"}
        />
        <InputField
          name={"phone_number"}
          label={"Phone number"}
          onChange={handleChange}
          placeholder={"Phone number"}
          type="number"
        />
        <InputField
          name={"address"}
          label={"Address"}
          onChange={handleChange}
          placeholder={"Address (area and street)"}
        />
        <div className="flex gap-4">
          <FormSelect
            options={cityOptions}
            name={"city"}
            placeholder={"Select city"}
          />
          <FormSelect
            options={districtOptions}
            name={"district"}
            placeholder={"Select district"}
          />
        </div>
      </form>
    </div>
  );
}

export default CheckoutForm;
