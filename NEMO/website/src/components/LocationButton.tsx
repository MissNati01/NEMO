import { Link } from "react-router-dom";
import styles from "../styles/LocationButton.module.css";

function LocationButton() {
  return (
    <div className={styles.container}>
      <Link to={"/location"} className={styles.link}>
        <div className={styles.location}>allgemeiner standort</div>
      </Link>
    </div>
  );
}
export default LocationButton;
