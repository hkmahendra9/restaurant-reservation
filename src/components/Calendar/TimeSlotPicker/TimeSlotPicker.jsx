
import React from "react";
import styles from "./TimeSlotPicker.module.css";

const timeSlots = {
  Morning: ["09:00 AM", "10:00 AM", "11:00 AM"],
  Afternoon: ["12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM"],
  Evening: ["06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM"],
};

function TimeSlotPicker({ selectedTime, onTimeChange }) {
  return (
    <div className={styles.timeSlotPicker}>
      <p className={styles.todayLabel}>Today</p>

      {Object.entries(timeSlots).map(([period, times]) => (
        <div key={period} className={styles.timePeriod}>
          <p className={styles.periodTitle}>{period}</p>

          <div className={styles.timeSlots}>
            {times.map((time) => (
              <button
                key={time}
                type="button"
                className={`${styles.timeButton} ${
                  selectedTime === time ? styles.selected : ""
                }`}
                onClick={() => onTimeChange(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TimeSlotPicker;
