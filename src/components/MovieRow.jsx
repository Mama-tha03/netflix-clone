import { useRef, useState, useEffect } from "react";
import styles from "./MovieRow.module.css";
import MovieCard from "./MovieCard";

function MovieRow({ title, movies = [] }) {
  const rowRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  // 🔹 Scroll Function
  const scroll = (direction) => {
    const container = rowRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // 🔹 Update arrow visibility safely
  const checkScrollPosition = () => {
    const container = rowRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;

    setIsAtStart(scrollLeft <= 0);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 5);
  };

  // 🔹 Scroll listener
  useEffect(() => {
    const container = rowRef.current;
    if (!container) return;

    container.addEventListener("scroll", checkScrollPosition);
    checkScrollPosition();

    return () => {
      container.removeEventListener("scroll", checkScrollPosition);
    };
  }, []);

  // 🔹 Keyboard navigation (only when hovered)
  useEffect(() => {
    const handleKey = (e) => {
      if (!isHovered) return;

      if (e.key === "ArrowRight") scroll("right");
      if (e.key === "ArrowLeft") scroll("left");
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isHovered]);

  return (
    <div
      className={styles.row}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2>{title}</h2>

      <div className={styles.wrapper}>
        {!isAtStart && (
          <button
            className={styles.arrowLeft}
            onClick={() => scroll("left")}
          >
            ◀
          </button>
        )}

        <div className={styles.movies} ref={rowRef}>
          {movies.length > 0 &&
            movies.map((movie, index) => (
              <MovieCard key={movie.id || index} movie={movie} />
            ))}
        </div>

        {!isAtEnd && (
          <button
            className={styles.arrowRight}
            onClick={() => scroll("right")}
          >
            ▶
          </button>
        )}
      </div>
    </div>
  );
}

export default MovieRow;
