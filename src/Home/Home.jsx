
import React from "react";
import { useNavigate } from "react-router-dom";

import HeroSlider from "../components/HeroSlider/HeroSlider";
import SearchBar from "../components/SearchBar/SearchBar";

import styles from "./Home.module.css";

function Home() {
  const navigate = useNavigate();

  const handleSearch = (state, city) => {
    if (!state || !city) {
      alert("Please select both state and city.");
      return;
    }

    navigate("/search", {
      state: {
        state,
        city,
      },
    });
  };

  return (
    <main className={styles.home}>
      <HeroSlider />

      <section id="locations" className={styles.searchSection}>
        <h2>Find Restaurants Near You</h2>

        <p>
          Select your state and city to discover restaurants.
        </p>

        <SearchBar onSearch={handleSearch} />
      </section>
    </main>
  );
}

export default Home;
