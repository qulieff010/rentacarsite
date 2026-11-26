import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <a href="/" className={styles.logo}>
        DRIVE<span>AZ</span>
      </a>

      <div className={styles.links}>
        <a href="/">Home</a>
        <a href="#cars">Cars</a>
        <a href="#categories">Categories</a>
        <a href="#contact">Contact</a>
      </div>

      <button className={styles.button}>Sign In</button>
    </nav>
  );
}

export default Navbar;