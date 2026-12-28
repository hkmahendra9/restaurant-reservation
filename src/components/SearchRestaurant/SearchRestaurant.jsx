
import React, { useEffect, useState } from "react";
import axios from "axios";

import RestaurantCard from "../RestaurantCard/RestaurantCard";
import styles from "./SearchRestaurant.module.css";

const API = "https://restaurantdata.onrender.com";

function SearchRestaurant({ selectedState, selectedCity, onBook }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedState || !selectedCity) {
      setRestaurants([]);
      return;
    }

    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API}/restaurants`, {
          params: {
            state: selectedState,
            city: selectedCity,
          },
          timeout: 90000,
        });

        const data = response.data;

        const restaurantList = Array.isArray(data)
          ? data
          : data.restaurants || data.data || [];

        setRestaurants(restaurantList);
      } catch (err) {
        console.error("Restaurant API error:", err);
        setError("Unable to load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [selectedState, selectedCity]);

  if (!selectedState || !selectedCity) {
    return <p>Please select a state and city to search.</p>;
  }

  if (loading) {
    return <p>Loading restaurants...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className={styles.searchResults}>
      <h1>
        {restaurants.length} restaurants available in {selectedCity}
      </h1>

      {restaurants.length === 0 ? (
        <p>No restaurants found.</p>
      ) : (
        <div className={styles.restaurantGrid}>
          {restaurants.map((restaurant, index) => (
            <RestaurantCard
              key={restaurant.id || restaurant._id || index}
              restaurant={restaurant}
              onBook={onBook}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default SearchRestaurant;
