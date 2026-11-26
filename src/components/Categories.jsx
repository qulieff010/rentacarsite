import styles from "./Categories.module.css";
import { carlistcategory } from "../data/Data";

function Categories() {
  return (
    <section className={styles.categories} id="categories">
      <h2>Car Categories</h2>
      <p>Choose the category that suits your journey</p>

      <div className={styles.categoryList}>
        {carlistcategory.map((item) => (
          <div className={styles.categoryCard} key={item.id}>
            <span>{item.icon}</span>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;