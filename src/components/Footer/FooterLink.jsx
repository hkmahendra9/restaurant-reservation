
import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function FooterLink({ to, children }) {
  return (
    <Link to={to} className={styles.footerLink}>
      {children}
    </Link>
  );
}

export default FooterLink;
