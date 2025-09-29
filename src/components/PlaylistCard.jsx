import React from "react";
import styles from "./Cards.module.css";
import { useNavigate } from "react-router-dom";

const PlaylistCard = ({ playlistId, name, cover }) => {
  const navigate = useNavigate();

  // Normalize cover URL or fallback
  let coverUrl = cover;

  if (!coverUrl) {
    coverUrl = "/assets/fallback_playlist.webp"; // place a real fallback in public/assets
  } else if (coverUrl.startsWith("//")) {
    coverUrl = `https:${coverUrl}`;
  } else if (coverUrl.startsWith("http://")) {
    coverUrl = coverUrl.replace("http://", "https://");
  }

  return (
    <div
      className={styles.card}
      onClick={() => navigate(`/playlist/${playlistId}`)}
      style={{ cursor: "pointer" }}
    >
      <div className={styles.thumbnail}>
        <img src={coverUrl} alt={name} />
      </div>
      <h4>{name}</h4>
    </div>
  );
};

export default PlaylistCard;
