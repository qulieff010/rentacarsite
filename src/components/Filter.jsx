import styles from "./Filter.module.css";


function Filter({ selectedCategory, setSelectedCategory }) {
  const categories = ["All", "Business", "SUV", "Comfort"];

  return (
    <div className={styles.filter}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={
            selectedCategory === category ? styles.active : ""
          }
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Filter;