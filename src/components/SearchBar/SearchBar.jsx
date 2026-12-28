
import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./SearchBar.module.css";

const API = "https://restaurantdata.onrender.com";

function getArray(data) {
  if (Array.isArray(data)) return data;

  if (data && typeof data === "object") {
    return data.states || data.cities || data.data || [];
  }

  return [];
}

function getName(item) {
  if (typeof item === "string") return item;

  return (
    item?.name ||
    item?.state ||
    item?.city ||
    item?.["State Name"] ||
    item?.["City Name"] ||
    ""
  );
}

function SearchBar({ onSearch }) {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStates() {
      setLoadingStates(true);

      try {
        const response = await axios.get(`${API}/states`);
        setStates(getArray(response.data));
      } catch (err) {
        console.error("States API error:", err);
        setError("Unable to load states. Please try again.");
      } finally {
        setLoadingStates(false);
      }
    }

    fetchStates();
  }, []);

  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    async function fetchCities() {
      setLoadingCities(true);
      setCities([]);
      setSelectedCity("");
      setError("");

      try {
        const response = await axios.get(
          `${API}/cities/${encodeURIComponent(selectedState)}`
        );

        setCities(getArray(response.data));
      } catch (err) {
        console.error("Cities API error:", err);
        setError("Unable to load cities. Please try again.");
      } finally {
        setLoadingCities(false);
      }
    }

    fetchCities();
  }, [selectedState]);

  function handleStateSelect(state) {
    setSelectedState(state);
    setSelectedCity("");
    setOpenState(false);
    setOpenCity(false);
  }

  function handleCitySelect(city) {
    setSelectedCity(city);
    setOpenCity(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!selectedState || !selectedCity) {
      setError("Please select both state and city.");
      return;
    }

    setError("");
    onSearch(selectedState, selectedCity);
  }

  return (
    <section className={styles.searchSection} id="locations">
      <h2>Find Your Favourite Restaurant</h2>

      <form onSubmit={handleSubmit} className={styles.searchForm}>
      
        <div
          id="state"
          className={styles.formGroup}
          onClick={() => {
            setOpenState(true);
            setOpenCity(false);
          }}
        >
          <label>Select State</label>

          <button
            type="button"
            className={styles.dropdownButton}
            aria-expanded={openState}
            onClick={(event) => {
              event.stopPropagation();
              setOpenState(true);
              setOpenCity(false);
            }}
          >
            {loadingStates ? "Loading states..." : selectedState || "Choose State"}
            <span>⌄</span>
          </button>

          {openState && (
            <ul className={styles.dropdownList}>
              {states.map((state, index) => {
                const name = getName(state);

                return (
                  <li
                    key={`${name}-${index}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleStateSelect(name);
                    }}
                  >
                    {name}
                  </li>
                );
              })}
            </ul>
          )}
        </div>


              
        <div
          id="city"
          className={styles.formGroup}
          onClick={() => {
            if (selectedState) {
              setOpenCity(true);
              setOpenState(false);
            }
          }}
        >
          <label>Select City</label>

          <button
            type="button"
            className={styles.dropdownButton}
            aria-expanded={openCity}
            onClick={(event) => {
              event.stopPropagation();

              if (selectedState) {
                setOpenCity(true);
                setOpenState(false);
              }
            }}
          >
            {loadingCities ? "Loading cities..." : selectedCity || "Choose City"}
            <span>⌄</span>
          </button>

          {openCity && (
            <ul className={styles.dropdownList}>
              {cities.map((city, index) => {
                const name = getName(city);

                return (
                  <li
                    key={`${name}-${index}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleCitySelect(name);
                    }}
                  >
                    {name}
                  </li>
                );
              })}
            </ul>
          )}
        </div>


        <button
          type="submit"
          id="searchBtn"
          disabled={!selectedState || !selectedCity}
        >
          Search
        </button>
      </form>

      {error && <p className={styles.error}>{error}</p>}
    </section>
  );
}

export default SearchBar;
