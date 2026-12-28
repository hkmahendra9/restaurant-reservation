
import React, { useState } from "react";

import DaySelector from "./DaySelector/DaySelector";
import TimeSlotPicker from "./TimeSlotPicker/TimeSlotPicker";

import styles from "./Calendar.module.css";

function getToday() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Calendar({ onSelectionChange }) {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [selectedTime, setSelectedTime] = useState("");

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedTime("");
    onSelectionChange?.({ date, time: "" });
  };

  const handleTimeChange = (time) => {
    setSelectedTime(time);

    onSelectionChange?.({
      date: selectedDate,
      time,
    });
  };

  return (
    <div className={styles.calendar}>
      <h3>Select Reservation Date</h3>

      <DaySelector
        selectedDate={selectedDate}
        onDateChange={handleDateChange}
      />

      <TimeSlotPicker
        selectedTime={selectedTime}
        onTimeChange={handleTimeChange}
      />
    </div>
  );
}

export default Calendar;
