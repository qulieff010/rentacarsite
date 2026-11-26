import styles from "./Hero.module.css";
import hero from "../assets/hero-desktop.avif"
function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.Hero}><img src={hero}/></div>
      <div className={styles.overlay}>
        <div className={styles.content}>
          <p className={styles.subtitle}>WELCOME TO DRIVE AZERBAIJAN</p>

          <h1>
            Find Your Perfect
            <br />
            Rental Car
          </h1>

          <p className={styles.description}>
            Explore Azerbaijan with comfort and freedom.
            Choose your car and enjoy your journey.
          </p>

          <a href="#cars" className={styles.button}>
            Explore Cars
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;