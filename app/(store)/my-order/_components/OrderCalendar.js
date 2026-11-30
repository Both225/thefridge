"use client";

import { DatePicker } from "antd";
import dayjs from "dayjs";

export default function OrderCalendar({ value, onDateChange }) {
  function handleDateChange(date) {
    if (!date) return;

    // Return selected date in YYYY-MM-DD format
    onDateChange(date.format("YYYY-MM-DD"));
  }

  return (
    <div className="w-full">
      <DatePicker
        value={dayjs(value)}
        onChange={handleDateChange}
        format="MMMM D, YYYY"
        allowClear={false}
        className="w-full h-12"
        placeholder="Select order date"
      />
    </div>
  );
}
