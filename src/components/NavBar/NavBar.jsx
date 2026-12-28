
import React from "react";
import { Link } from "react-router-dom";
import styles from "./NavBar.module.css";

function NavBar() {
  return (
    <nav className={styles.navbar}>

      <div className={styles.logo}>
        FoodBook
      </div>

      <div className={styles.navLinks}>
        <Link to="/">Find Restaurants</Link>

        <Link to="/#locations">Locations</Link>

        <Link to="/my-bookings">Reservations</Link>
      </div>

    </nav>
  );
}

export default NavBar;
