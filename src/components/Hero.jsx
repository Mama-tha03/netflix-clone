import { useState, useEffect } from "react";
import styles from "./Hero.module.css";

const movies = [
  { title: "Movie One", description: "Description 1" },
  { title: "Movie Two", description: "Description 2" },
  { title: "Movie Three", description: "Description 3" },
];

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % movies.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1 className={styles.title}>{movies[index].title}</h1>
        <p className={styles.description}>
          {movies[index].description}
        </p>

        <div className={styles.buttons}>
          <button className={styles.primaryBtn}>▶ Play</button>
          <button className={styles.secondaryBtn}>More Info</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;

