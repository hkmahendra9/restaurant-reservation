
import React from "react";
import styles from "./RestaurantCard.module.css";

function RestaurantCard({ restaurant, onBook }) {

  const name =
    restaurant["Restaurant Name"] ||
    restaurant.restaurantName ||
    restaurant.name ||
    "Restaurant Name";

  const address =
    restaurant.Address ||
    restaurant.address ||
    "Address not available";

  const city =
    restaurant.City ||
    restaurant.city ||
    "City not available";

  const state =
    restaurant.State ||
    restaurant.state ||
    "State not available";

  const rating =
    restaurant["Overall Rating"] ??
    restaurant.overallRating ??
    restaurant.rating ??
    "Not rated";

  return (
    <article className={styles.card}>

      <div className={styles.restaurantImage}>
        <span>🍽️</span>
      </div>

      <div className={styles.details}>

        <h3>{name}</h3>

        <p>
          <strong>Address:</strong> {address}
        </p>

        <p>
          <strong>City:</strong> {city}
        </p>

        <p>
          <strong>State:</strong> {state}
        </p>

        <p>
          <strong>Overall Rating:</strong> ⭐ {rating}
        </p>

        <button
          type="button"
          onClick={() => onBook && onBook(restaurant)}
        >
          Book FREE Reservation
        </button>

      </div>

    </article>
  );
}

export default RestaurantCard;
