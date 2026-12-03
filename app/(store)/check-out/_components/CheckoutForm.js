"use client";
"use no memo";

import { useState, useEffect } from "react";

import { getProfile } from "@/app/_services/profile/profileService";
import { Switch } from "antd";
import { useForm } from "react-hook-form";

function CheckoutForm({ id }) {
  const [isSwitch, setIsSwitch] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { error },
    reset,
    getValues,
  } = useForm();

  async function onExistingProfile() {
    setIsSwitch(!isSwitch);
  }

  function onSubmit(data) {
    console.log(data);
  }

  useEffect(() => {
    async function fetchProfile() {
      const { profile } = await getProfile();

      const { name, phone_number } = profile;

      reset({
        name: name,
        phone_number: phone_number,
      });
    }

    if (isSwitch) {
      fetchProfile();
    } else {
      reset({
        ...getValues(),
        name: "",
        phone_number: "",
      });
    }
  }, [isSwitch, reset, getValues]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 bg-surface p-6 rounded-lg shadow-raised"
      id={id}
    >
      <input
        type="text"
        placeholder="Name"
        {...register("name")}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
      <input
        type="text"
        placeholder="Phone number"
        {...register("phone_number")}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
      <input
        type="text"
        placeholder="Delivery instruction (optional)"
        {...register("delivery_instruction")}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
      <div className="flex gap-4 items-center">
        <p className="text-[1.4rem]">Use existing data</p>
        <Switch size="small" onChange={onExistingProfile} />
      </div>
    </form>
  );
}

export default CheckoutForm;

// function handleChange(e) {
//   const { name, value } = e.target;

//   dispatch(updateField({ field: name, value }));
// }

//  <InputField
//           name={"name"}
//           label={"Name"}
//           onChange={handleChange}
//           placeholder={"Name"}
//         />
//         <InputField
//           name={"phone_number"}
//           label={"Phone number"}
//           onChange={handleChange}
//           placeholder={"Phone number"}
//           type="number"
//         />
//         <InputField
//           name={"address"}
//           label={"Address"}
//           onChange={handleChange}
//           placeholder={"Address (area and street)"}
//         />
//         <div className="flex gap-4">
//           <FormSelect
//             options={cityOptions}
//             name={"city"}
//             placeholder={"Select city"}
//           />
//           <FormSelect
//             options={districtOptions}
//             name={"district"}
//             placeholder={"Select district"}
//           />
//         </div>
