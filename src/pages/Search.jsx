// src/pages/Search.jsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import styles from "./Dashboard.module.css";
import TrackCard from "../components/TrackCard";

const clientId = "0298b9c6";

export default function Search({ setCurrentTrack }) {
  const location = useLocation();
  const queryFromNav = location.state?.query || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false); // new state

  useEffect(() => {
    if (queryFromNav) {
      handleSearch(queryFromNav);
    }
  }, [queryFromNav]);

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    setHasSearched(true); // mark that search has been attempted

    try {
      const response = await fetch(
        `https://api.jamendo.com/v3.0/tracks/?client_id=${clientId}&format=json&limit=10&namesearch=${encodeURIComponent(
          query
        )}`
      );
      const data = await response.json();

      if (data.results?.length) {
        setResults(data.results);
      } else {
        setError("No results found.");
        setResults([]);
      }
    } catch (err) {
      setError("Failed to fetch results.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      <h2>Search Results</h2>

      <div className={styles.tracks} style={{ marginTop: "20px" }}>
        {loading && <p>Loading...</p>}

        {!loading && !hasSearched && <p>Nothing searched yet.</p>}

        {!loading && error && <p className={styles.errorText}>{error}</p>}

        {!loading &&
          results.length > 0 &&
          results.map((track) => (
            <TrackCard
              key={track.id}
              title={track.name}
              artist={track.artist_name}
              duration={
                Math.floor(track.duration / 60) +
                ":" +
                ("0" + (track.duration % 60)).slice(-2)
              }
              audio={track.audio}
              onClick={() => setCurrentTrack(track)}
            />
          ))}
      </div>
    </div>
  );
}
