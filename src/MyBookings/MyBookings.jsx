
import React, { useState } from "react";
import styles from "./MyBookings.module.css";

function MyBookings() {
  const [bookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bookings")) || [];
    } catch (error) {
      console.error("Unable to read bookings:", error);
      return [];
    }
  });

  function formatDate(date) {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <main className={styles.bookingsPage}>
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p className={styles.emptyMessage}>
          You don't have any reservations yet.
        </p>
      ) : (
        <div className={styles.bookingList}>
          {bookings.map((booking, index) => {
            const restaurantName =
              booking.restaurantName ||
              booking.restaurant?.["Restaurant Name"] ||
              booking.restaurant?.restaurantName ||
              booking.restaurant?.name ||
              "Restaurant";

            const bookingDate =
              booking.bookingDate || booking.date;

            const bookingTime =
              booking.bookingTime || booking.time;

            return (
              <div className={styles.bookingCard} key={booking.id || index}>
                <h3>{restaurantName}</h3>

                <p>
                  <strong>Reservation Date:</strong>{" "}
                  {formatDate(bookingDate)}
                </p>

                <p>
                  <strong>Reservation Time:</strong>{" "}
                  {bookingTime || "Time not available"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default MyBookings;
