// src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";  // ✅ import Link
import styles from "../pages/Dashboard.module.css";

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Sidebar panel */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <ul>
          <li>
            <Link
              to="/dashbaord"
              onClick={onClose}
              className={styles.favoritesLink}
            >
              Dashboard
            </Link>

          </li>
          <li>
            <Link
              to="/search"
              onClick={onClose}
              className={styles.favoritesLink}
            >
              Search
            </Link>

          </li>
          <li>
            <Link
              to="/favorites"
              onClick={onClose}
              className={styles.favoritesLink}
            >
              My Favorites
            </Link>
          </li>
          <li>
          <Link 
          to="/recently-played"
           onClick={onClose}
           className={styles.favoritesLink}>
               Recently Played
         </Link>
        </li>

        </ul>
      </aside>

      {/* Overlay */}
      {isOpen && <div className={styles.overlay} onClick={onClose}></div>}
    </>
  );
}
