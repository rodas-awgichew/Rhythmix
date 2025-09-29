// src/components/MiniPlayer.jsx
import React, { useState, useEffect, useRef } from "react";
import styles from "./Cards.module.css";

const MiniPlayer = ({ track }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // Load track when changed
  useEffect(() => {
    if (track) {
      audioRef.current.load();
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [track]);

  // Check if track is already a favorite
  useEffect(() => {
    if (!track) return;

    try {
      const saved = JSON.parse(localStorage.getItem("favorites")) || [];
      if (Array.isArray(saved)) {
        setIsFavorite(saved.some((t) => String(t.id) === String(track.id)));
      } else {
        setIsFavorite(false);
      }
    } catch (err) {
      console.error("Error reading favorites from localStorage:", err);
      setIsFavorite(false);
    }
  }, [track]);

  // --- Recently Played ---
  const saveRecentlyPlayed = (track) => {
    if (!track) return;

    try {
      let saved = JSON.parse(localStorage.getItem("recentlyPlayed")) || [];

      // Remove if already exists
      saved = saved.filter((t) => String(t.id) !== String(track.id));

      // Add to the front
      saved.unshift(track);

      // Keep only last 10
      if (saved.length > 10) saved = saved.slice(0, 10);

      localStorage.setItem("recentlyPlayed", JSON.stringify(saved));
    } catch (err) {
      console.error("Error saving recently played:", err);
    }
  };

  // Play / Pause toggle
  const togglePlay = () => {
    if (!track) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
      saveRecentlyPlayed(track); // ✅ save when played
    }
  };

  const skipForward = () => {
    audioRef.current.currentTime = Math.min(
      audioRef.current.currentTime + 10,
      duration
    );
  };

  const skipBackward = () => {
    audioRef.current.currentTime = Math.max(
      audioRef.current.currentTime - 10,
      0
    );
  };

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
    setDuration(audioRef.current.duration || 0);
  };

  const handleSeek = (e) => {
    const newTime = e.target.value;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  if (!track) return null;

  // --- Favorites ---
  const toggleFavorite = () => {
    if (!track) return;
    try {
      const saved = JSON.parse(localStorage.getItem("favorites")) || [];
      if (isFavorite) {
        const updated = saved.filter((t) => String(t.id) !== String(track.id));
        localStorage.setItem("favorites", JSON.stringify(updated));
        setIsFavorite(false);
      } else {
        saved.push(track);
        localStorage.setItem("favorites", JSON.stringify(saved));
        setIsFavorite(true);
      }
    } catch (err) {
      console.error("Error updating favorites:", err);
    }
  };

  return (
    <div className={styles.miniPlayer}>
      {/* Track Info */}
      <div className={styles.trackInfo}>
        <img
          src={track.album_image || track.cover?.replace("http://", "https://")}
          alt={track.name}
          className={styles.trackCover}
        />
        <div>
          <p className={styles.trackName}>{track.name}</p>
          <p className={styles.artistName}>{track.artist_name}</p>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button onClick={skipBackward}>⏪ 10s</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸️" : "▶️"}</button>
        <button onClick={skipForward}>10s ⏩</button>
        <button onClick={toggleFavorite}>
          {isFavorite ? "★ Favorited" : "⭐ Favorite"}
        </button>
      </div>

      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleSeek}
          className={styles.progressBar}
        />
        <span>{formatTime(duration)}</span>
      </div>

      <audio
        ref={audioRef}
        src={track.audio}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
      />
    </div>
  );
};

export default MiniPlayer;
