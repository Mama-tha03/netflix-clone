import { useState } from "react";
import { useScroll } from "../hooks/useScroll";
import styles from "./Navbar.module.css";

function Navbar() {
  const scrolled = useScroll(100);
  const [showSearch, setShowSearch] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.logo}>NETFLIX</div>

      <div className={styles.navLinks}>
        {["Home", "TV Shows", "Movies", "New & Popular", "My List"].map(
          (link) => (
            <span key={link}>{link}</span>
          )
        )}
      </div>

      <div className={styles.rightSection}>
        <div className={styles.searchContainer}>
          {showSearch && <input className={styles.searchInput} />}
          <span onClick={() => setShowSearch(!showSearch)}>🔍</span>
        </div>

        <div
          className={styles.profile}
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          👤
          {showDropdown && (
            <div className={styles.dropdown}>
              <p>Account</p>
              <p>Help</p>
              <p>Sign Out</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
