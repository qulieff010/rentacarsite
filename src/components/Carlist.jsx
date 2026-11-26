import styles from "./Carlist.module.css";
import Carlistitems from "./Carlistitems";

import { useEffect, useState } from "react";
import { carlistcategory} from "../data/Data";
import Filter from "./Filter";

function Carlist() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [cars, setCars] = useState([]);

  async function getData() {
    const url = "https://www.driveazerbaijan.com/api/all-cars";
    

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Response status: ${response.status}");
      }

      const result = await response.json();
      setCars(result.cars);
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  const filteredCars = cars?.filter(
    (car) => car.category === activeCategory || activeCategory === "all",
  );

  return (
    <div className={styles.CarlistBox}>
      <h2 className={styles.title}>Find Your Drive</h2>
      <p className={styles.paragrahp}>Choose a car that fits your trip.</p>
      <section className={styles.buttonBox}>
        {carlistcategory.map((car) => (
          <Filter
            setActiveCategory={setActiveCategory}
            category={car.category}
          />
        ))}
      </section>
      <div className={styles.Carlist}>
        {filteredCars?.map((car) => (
          <Carlistitems key={car.id}  car={car}/>
        ))}
      </div>
    </div>
  );
}

export default Carlist;