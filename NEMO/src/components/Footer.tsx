import styles from "../styles/Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <a
          href="https://github.com/MissNati01/NEMO"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="src/pics/GitHub_Invertocat_Logo.png"
            alt="GitHub"
            style={{ width: "30px", height: "30px" }}
          />
        </a>
      </div>
    </footer>
  );
}
export default Footer;
