import React, { useEffect, useState } from "react";

// Default categories
const defaultCategories = [
  { title: "Trending", query: "Avengers" },
  { title: "Action", query: "Mission Impossible" },
  { title: "Comedy", query: "Friends" },
  { title: "Horror", query: "Conjuring" },
  { title: "Sci-Fi", query: "Star Wars" },
];

function Home() {
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  const [moviesByCategory, setMoviesByCategory] = useState({});
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch movies by search term
  const fetchMovies = async (searchTerm) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}&type=movie`
      );
      const data = await res.json();
      if (data.Response === "True") {
        return data.Search;
      }
      return [];
    } catch (err) {
      console.error("Error fetching movies:", err);
      return [];
    }
  };

  // Load default categories
  useEffect(() => {
    const loadCategories = async () => {
      const result = {};
      for (let cat of defaultCategories) {
        result[cat.title] = await fetchMovies(cat.query);
      }
      setMoviesByCategory(result);
      setLoading(false);
    };

    loadCategories();
  }, []);

  // Handle Search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    const results = await fetchMovies(query);
    setSearchResults(results);
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch} style={styles.searchForm}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.searchInput}
        />
        <button type="submit" style={styles.searchButton}>
          Search
        </button>
      </form>

      {/* 🔎 Search Results */}
      {query && (
        <div style={styles.category}>
          <h2 style={styles.categoryTitle}>Search Results</h2>
          <div style={styles.row}>
            {searchResults.length > 0 ? (
              searchResults.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))
            ) : (
              !loading && <p>No movies found.</p>
            )}
          </div>
        </div>
      )}

      {/* 🎬 Default Categories */}
      {!query &&
        !loading &&
        defaultCategories.map((cat) => (
          <div key={cat.title} style={styles.category}>
            <h2 style={styles.categoryTitle}>{cat.title}</h2>
            <div style={styles.row}>
              {moviesByCategory[cat.title]?.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          </div>
        ))}

      {loading && (
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          Loading movies...
        </p>
      )}
    </div>
  );
}

// 🎬 Movie Card Component (clean & reusable)
function MovieCard({ movie }) {
  return (
    <div style={styles.card}>
      <img
        src={
          movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "/no-image.png"
        }
        alt={movie.Title}
        style={styles.poster}
        loading="lazy"
        onError={(e) => (e.target.src = "/no-image.png")}
      />
      <h4 style={styles.movieTitle}>{movie.Title}</h4>
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#141414",
    color: "white",
    minHeight: "100vh",
  },
  searchForm: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  },
  searchInput: {
    width: "300px",
    padding: "10px",
    borderRadius: "4px 0 0 4px",
    border: "none",
    fontSize: "16px",
  },
  searchButton: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "0 4px 4px 0",
    backgroundColor: "#e50914",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  category: {
    marginBottom: "40px",
  },
  categoryTitle: {
    margin: "0 0 10px 10px",
    fontSize: "1.5rem",
  },
  row: {
    display: "flex",
    overflowX: "auto",
    gap: "10px",
    padding: "10px 0",
  },
  card: {
    minWidth: "150px",
    borderRadius: "5px",
    overflow: "hidden",
    backgroundColor: "#1f1f1f",
    flexShrink: 0,
    cursor: "pointer",
    transition: "transform 0.3s ease",
  },
  poster: {
    width: "100%",
    height: "225px",
    objectFit: "cover",
    backgroundColor: "#333",
  },
  movieTitle: {
    fontSize: "0.9rem",
    textAlign: "center",
    padding: "5px",
  },
};

export default Home;
