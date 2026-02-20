import { memo, useContext, useRef, useEffect, useState } from "react";
import { MoviesContext } from "../context/MoviesContext";

function MovieCard({ movie }) {
  const { dispatch } = useContext(MoviesContext);
  const imgRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // 🔥 Intersection Observer for Lazy Image Loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (imgRef.current) observer.observe(imgRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="movie-card"
      onClick={() =>
        dispatch({ type: "SET_SELECTED", payload: movie })
      }
    >
      {isVisible ? (
        <img ref={imgRef} src={movie.image} alt={movie.title} />
      ) : (
        <div ref={imgRef} className="image-placeholder" />
      )}
    </div>
  );
}

export default memo(MovieCard);
