"use client";

import { Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { updateField } from "../../../_redux/features/addressFormSlice";

export default function FormSelect({ name, options, placeholder }) {
  const dispatch = useDispatch();

  const value = useSelector((state) => state.form[name]);

  function handleChange(value) {
    dispatch(
      updateField({
        field: name,
        value,
      }),
    );
  }

  return (
    <Select
      className="w-full"
      size="large"
      placeholder={placeholder}
      options={options}
      value={value || undefined}
      onChange={handleChange}
      allowClear
    />
  );
}
