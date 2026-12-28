
import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div>
          <h3>FoodBook</h3>
          <p>Discover restaurants and reserve your table easily.</p>
        </div>

        <div className={styles.footerLinks}>
          <Link to="/">Home</Link>
          <Link to="/my-bookings">My Bookings</Link>
          <a href="#locations">Find Restaurants</a>
        </div>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} FoodBook. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
