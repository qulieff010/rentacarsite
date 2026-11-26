import styles from "./Categories.module.css";

function Categoryitems({ image, title, price }) {
  return (
    <div className={styles.categoryitems}>
      <img className={styles.categoryImage} src={image} alt={title} />
      <h3 className={styles.categoryTitle}>{title}</h3>
      <p className={styles.categoryPrice}>{price}</p>
      <button className={styles.categoryButton}>Explore Category</button>
    </div>
  );
}

export default Categoryitems;