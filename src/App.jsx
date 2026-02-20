import React from "react";
import Home from "./pages/Home"; // Make sure Home.jsx is in src/pages/

function App() {
  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>Netflix Clone</h1>
      </header>

      {/* Main content */}
      <main>
        <Home />
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© {new Date().getFullYear()} My Netflix Clone</p>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    backgroundColor: "#141414",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#141414",
    borderBottom: "1px solid #333",
  },
  title: {
    margin: 0,
    fontSize: "2rem",
  },
  footer: {
    padding: "15px",
    textAlign: "center",
    backgroundColor: "#141414",
    borderTop: "1px solid #333",
    marginTop: "50px",
  },
};

export default App;
