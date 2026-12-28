
import React, { useState } from "react";
import { useLocation } from "react-router-dom";

import SearchRestaurant from "../components/SearchRestaurant/SearchRestaurant";
import BookingModal from "../components/BookingModal/BookingModal";

import styles from "./Search.module.css";

function Search() {
  const location = useLocation();

  const selectedState = location.state?.state || "";
  const selectedCity = location.state?.city || "";

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleBook = (restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  const handleCloseModal = () => {
    setSelectedRestaurant(null);
  };

  const handleConfirmBooking = (bookingDetails) => {
    const existingBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    const updatedBookings = [
      ...existingBookings,
      {
        ...bookingDetails,
        id: Date.now(),
      },
    ];

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    alert("Reservation booked successfully!");

    setSelectedRestaurant(null);
  };

  return (
    <main className={styles.searchPage}>
      <SearchRestaurant
        selectedState={selectedState}
        selectedCity={selectedCity}
        onBook={handleBook}
      />

      {selectedRestaurant && (
        <BookingModal
          restaurant={selectedRestaurant}
          onClose={handleCloseModal}
          onConfirm={handleConfirmBooking}
        />
      )}
    </main>
  );
}

export default Search;
