import styles from "../styles//Login.module.css";

function Login() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Login</h1>
      <form
        className={styles.form} //onSubmit={}
      >
        <input
          type="text"
          placeholder="Username"
          className={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className={styles.input}
          required
        />
        <button type="submit" className={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
}
export default Login;
