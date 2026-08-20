import { Link } from "react-router-dom";
import { useState } from "react";
import styles from "../styles/Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="" className={styles.back}>
          Back
        </Link>
        <h1 className={styles.title}>NEMO</h1>
        <Link to="/settings" className={styles.settings}>
          Settings
        </Link>
      </div>
    </header>
  );
}
export default Header;
