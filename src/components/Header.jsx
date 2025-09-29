// src/components/Header.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../pages/Dashboard.module.css";
import Sidebar from "./Sidebar";
import SearchBar from "./SearchBar";

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (query) => {
    // navigate to /search with query as state
    navigate("/search", { state: { query } });
  };

  return (
    <>
      <header className={styles.headerContainer}>
        <div className={styles.headerContent}>
          {/* Sidebar toggle */}
          <button
            className={styles.sidebarToggle}
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <h1 className={styles.appTitle}>Music App</h1>

          {/* Search Input inside header */}
          <div className={styles.searchContainer}>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
