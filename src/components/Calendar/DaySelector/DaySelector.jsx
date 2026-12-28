

import React from "react";
import styles from "./DaySelector.module.css";

function DaySelector({ selectedDate, onDateChange }) {
  const today = new Date();

  const days = Array.from({ length: 8 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    return date;
  });

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  return (
    <div className={styles.daySelector}>
      {days.map((date) => {
        const dateValue = formatDate(date);
        const isSelected = selectedDate === dateValue;

        return (
          <button
            key={dateValue}
            type="button"
            className={`${styles.dayButton} ${
              isSelected ? styles.selected : ""
            }`}
            onClick={() => onDateChange(dateValue)}
          >
            <span>
              {date.toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </span>

            <strong>{date.getDate()}</strong>

            <span>
              {date.toLocaleDateString("en-US", {
                month: "short",
              })}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default DaySelector;
