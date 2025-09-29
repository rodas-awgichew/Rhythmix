// src/pages/Favorites.jsx
import React, { useState, useEffect } from "react";
import styles from "./Dashboard.module.css"; // reuse your dashboard styles

const Favorites = ({ setCurrentTrack }) => {
  const [favorites, setFavorites] = useState([]);

  // load favorites (defensive)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("favorites")) || [];
      setFavorites(Array.isArray(saved) ? saved.filter((t) => t && t.id) : []);
    } catch (err) {
      console.error("Error reading favorites:", err);
      setFavorites([]);
    }
  }, []);

  // remove a track by id (string-safe)
  const removeFromFavorites = (trackId) => {
    if (!trackId) return;
    try {
      const saved = JSON.parse(localStorage.getItem("favorites")) || [];
      const updated = saved.filter((t) => t && String(t.id) !== String(trackId));
      localStorage.setItem("favorites", JSON.stringify(updated));
      setFavorites(Array.isArray(updated) ? updated.filter((t) => t && t.id) : []);

      // If the removed track was playing, clear the current track so MiniPlayer stops
      if (typeof setCurrentTrack === "function") {
        setCurrentTrack((prev) => (prev && String(prev.id) === String(trackId) ? null : prev));
      }
    } catch (err) {
      console.error("Error removing favorite:", err);
    }
  };

  // play handler (stop propagation so parent clicks don't interfere)
  const handlePlay = (track, e) => {
    if (e) e.stopPropagation();
    if (typeof setCurrentTrack === "function") setCurrentTrack(track);
  };

  return (
    <div className={styles.dashboardContainer}>
      <h2 className={styles.pageTitle}>🎵 My Favorites</h2>

      {favorites.length === 0 && <p>No favorites yet.</p>}

      <div className={styles.cardGrid}>
        {favorites.map((track, index) => (
          <div
            key={track.id || index}
            className={styles.card}
            onClick={() => handlePlay(track)} // clicking card plays
          >
            <img
              src={track.album_image || track.cover?.replace("http://", "https://") || "/placeholder.png"}
              alt={track.name || "Unnamed track"}
              className={styles.cardImage}
            />

            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{track.name || "Unnamed Track"}</h3>
              <p className={styles.cardSubtitle}>{track.artist_name || ""}</p>

              <div className={styles.cardActions}>
                <button
                  className={styles.playButton}
                  onClick={(e) => handlePlay(track, e)}
                  aria-label={`Play ${track.name || "track"}`}
                >
                  ▶
                </button>

                <button
                  className={styles.removeButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromFavorites(track.id);
                  }}
                  aria-label={`Remove ${track.name || "track"}`}
                >
                  ❌ 
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
