
import React, { useState } from "react";
import Calendar from "../Calendar/Calendar";
import styles from "./BookingModal.module.css";

function BookingModal({ restaurant, onClose, onConfirm }) {
  const [selection, setSelection] = useState({
    date: "",
    time: "",
  });

  const handleConfirm = () => {
    if (!selection.date || !selection.time) {
      alert("Please select a date and time.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selected = new Date(`${selection.date}T00:00:00`);

    const lastAllowedDate = new Date(today);
    lastAllowedDate.setDate(today.getDate() + 7);

    if (selected < today || selected > lastAllowedDate) {
      alert("Please select a date within the next 7 days.");
      return;
    }

    onConfirm({
      restaurant,
      date: selection.date,
      time: selection.time,
    });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          className={styles.closeButton}
          onClick={onClose}
          type="button"
        >
          ×
        </button>

        <h2>Book Your Reservation</h2>

        <h3>
          {restaurant?.["Restaurant Name"] ||
            restaurant?.restaurantName ||
            restaurant?.name}
        </h3>

        <Calendar onSelectionChange={setSelection} />

        <button
          type="button"
          className={styles.confirmButton}
          onClick={handleConfirm}
        >
          Confirm Reservation
        </button>
      </div>
    </div>
  );
}

export default BookingModal;
