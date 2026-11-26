  import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Filter from "./components/Filter";
import Categories from "./components/Categories";
import Carlist from "./components/Carlist";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Filter/>
      <Categories />
      <Carlist />
    </>
  );
}

export default App;