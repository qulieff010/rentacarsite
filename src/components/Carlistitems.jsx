import styles from "./Carlist.module.css";

function Carlistitems({ car }) {
  return (
    <div className={styles.Carlistitems}>
      <img className={styles.CarlistImage} src={`https://www.driveazerbaijan.com${car.images[0].src}`} alt={car.title} />
      <div className={styles.Carlistwrites}>
        <p className={styles.CarlistCategory}>{car.category}</p>
        <div className={styles.CarlistAbout}>
          <h3 className={styles.CarlistTitle}>{car.name}</h3>
          <p className={styles.CarlistPrice}>From ₼ {car.priceFrom}/ day</p>
        </div>
        <div className={styles.CarlistitemsButtons}>
          <div className={styles.CarlistBUTTONS}>
            <button className={styles.CarlistButton}>View Car</button>
            <button className={styles.CarlistButton2}>
              Check Availability on WhatsApp
            </button>
          </div>
          <p className={styles.CarlistButtonParaqraf}>
            Cars are not only black - other colors are available. Message us on
            WhatsApp for photos of the color you want.
          </p>
        </div>
      </div>
    </div>
  );
}
export default  Carlistitems