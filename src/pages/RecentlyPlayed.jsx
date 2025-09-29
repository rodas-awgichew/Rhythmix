// src/pages/RecentlyPlayed.jsx
import React, { useState, useEffect } from "react";
import styles from "./Dashboard.module.css";

const RecentlyPlayed = ({ setCurrentTrack }) => {
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("recentlyPlayed")) || [];
      setRecent(Array.isArray(saved) ? saved.filter((t) => t && t.id) : []);
    } catch (err) {
      console.error("Error loading recently played:", err);
      setRecent([]);
    }
  }, []);

  const handlePlay = (track, e) => {
    if (e) e.stopPropagation();
    if (typeof setCurrentTrack === "function") setCurrentTrack(track);
  };

  return (
    <div className={styles.dashboardContainer}>
      <h2 className={styles.pageTitle}>⏱ Recently Played</h2>

      {recent.length === 0 && <p>No tracks played yet.</p>}

      <div className={styles.cardGrid}>
        {recent.map((track, index) => (
          <div
            key={track.id || index}
            className={styles.card}
            onClick={() => handlePlay(track)}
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
                >
                  ▶ 
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentlyPlayed;
