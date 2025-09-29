import React from "react";
import styles from "./Cards.module.css";

const TrackCard = ({ title, artist, duration, audio, onClick }) => {
  const handleDownload = async () => {
    if (!audio) return;
    try {
      const response = await fetch(audio);
      const blob = await response.blob(); // convert to blob
      const url = window.URL.createObjectURL(blob);

      // create a temporary link to trigger download
      const link = document.createElement("a");
      link.href = url;
      link.download = `${title}.mp3`;
      document.body.appendChild(link);
      link.click();

      // clean up
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  return (
    <div className={styles.trackCard}>
      <div className={styles.trackMeta}>
        <div>
          <p className={styles.trackName}>{title}</p>
          <p className={styles.artistName}>{artist}</p>
        </div>
        <span className={styles.duration}>{duration}</span>
      </div>

      {/* Buttons */}
      <div className={styles.trackActions}>
        {/* Play button */}
        <button className={styles.playBtn} onClick={onClick}>
          ▶
        </button>

        {/* Download button */}
        {audio && (
          <button className={styles.downloadBtn} onClick={handleDownload}>
            ⬇
          </button>
        )}
      </div>
    </div>
  );
};

export default TrackCard;
