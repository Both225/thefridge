"use client";

import { DatePicker as AntDatePicker } from "antd";
import { format, parseISO } from "date-fns";
import dateFnsGenerateConfig from "@rc-component/picker/generate/dateFns";

const DatePicker = AntDatePicker.generatePicker(dateFnsGenerateConfig);

export default function OrderCalendar({ value, onDateChange }) {
  function handleDateChange(date) {
    if (!date) return;

    // Return selected date in YYYY-MM-DD format
    onDateChange(format(date, "yyyy-MM-dd"));
  }

  return (
    <div className="w-full">
      <DatePicker
        value={value ? parseISO(value) : null}
        onChange={handleDateChange}
        format="MMMM d, yyyy"
        allowClear={false}
        className="w-full h-12"
        placeholder="Select order date"
      />
    </div>
  );
}
