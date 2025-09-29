import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import PlaylistCard from "../components/PlaylistCard";
import TrackCard from "../components/TrackCard";
import styles from "./Dashboard.module.css";

const clientId = "0298b9c6"; // Jamendo Client ID

const Dashboard = ({ setCurrentTrack }) => {
  const [playlists, setPlaylists] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [error, setError] = useState(null);
const fallbackImages = [
  "/assets/fallback_playlist1.webp",
  "/assets/fallback_playlist2.jpg",
  "/assets/fallback_playlist3.jpeg",
  "/assets/fallback_playlist4.jpeg",
];
  useEffect(() => {
    const fetchPlaylistsAndTracks = async () => {
      try {
        // --- Fetch playlists ---
        const resPlaylists = await fetch(
          `https://api.jamendo.com/v3.0/playlists/?client_id=${clientId}&format=json&limit=10`
        );
        const dataPlaylists = await resPlaylists.json();
        const playlists = dataPlaylists.results || [];

        // --- Map playlist covers ---
       const playlistsWithCover = await Promise.all(
  playlists.map(async (pl, index) => {
    // 1️⃣ Use playlist image if exists
    if (pl.image) {
      return { ...pl, image: pl.image.replace("http://", "https://") };
    }

    try {
      // 2️⃣ Fetch tracks for this playlist
      const resTracks = await fetch(
        `https://api.jamendo.com/v3.0/playlists/tracks/?client_id=${clientId}&id=${pl.id}&limit=10`
      );
      const trackData = await resTracks.json();
      const tracks = trackData.results || [];

      // 3️⃣ Pick first track with album image
      const trackWithCover = tracks.find(
        (t) => t.album_image || t.cover || t.image
      );

      if (trackWithCover) {
        return {
          ...pl,
          image: (trackWithCover.album_image || trackWithCover.cover || trackWithCover.image).replace(
            "http://",
            "https://"
          ),
        };
      } else {
        // 4️⃣ Use fallback based on index
        const fallback = fallbackImages[index % fallbackImages.length];
        return { ...pl, image: fallback };
      }
    } catch {
      const fallback = fallbackImages[index % fallbackImages.length];
      return { ...pl, image: fallback };
    }
  })
);


        setPlaylists(playlistsWithCover);

        // --- Fetch top tracks globally ---
        const resTracks = await fetch(
          `https://api.jamendo.com/v3.0/tracks/?client_id=${clientId}&format=json&limit=8`
        );
        const dataTracks = await resTracks.json();
        setTracks(dataTracks.results || []);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchPlaylistsAndTracks();
  }, []);

  // Helper to format duration in mm:ss
  const formatDuration = (sec) => {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <div className={styles.dashboardContainer}>
      <main className={styles.mainContent}>
        {error && <p style={{ color: "red" }}>Error: {error}</p>}

        {/* Playlists Section */}
        <section className={styles.section}>
          <h2>Top Playlists</h2>
          <div className={styles.playlists}>
            {playlists.length === 0 ? (
              <p>Loading playlists...</p>
            ) : (
              playlists.map((playlist) => (
                <PlaylistCard
                  key={playlist.id}
                  playlistId={playlist.id}
                  name={playlist.name}
                  cover={playlist.image}
                />
              ))
            )}
          </div>
        </section>

        {/* Tracks Section */}
        <section className={styles.section}>
          <h2>Top Tracks</h2>
          <div className={styles.tracks}>
            {tracks.length === 0 ? (
              <p>Loading tracks...</p>
            ) : (
              tracks.map((track) => (
                <TrackCard
                  key={track.id}
                  title={track.name}
                  artist={track.artist_name}
                  duration={formatDuration(track.duration)}
                  audio={track.audio}
                  onClick={() => setCurrentTrack(track)}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
