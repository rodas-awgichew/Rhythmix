import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "../components/Cards.module.css";
import header from "../components/Header";

function PlaylistDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.jamendo.com/v3.0/playlists/tracks/?client_id=0298b9c6&id=${id}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.results.length > 0) {
          setPlaylist(data.results[0]);
        }
      });
  }, [id]);

  if (!playlist) return <p>Loading playlist...</p>;

  // Extract albums from tracks
  const albumsMap = {};
  playlist.tracks.forEach((track) => {
    if (!albumsMap[track.album_id]) {
      albumsMap[track.album_id] = {
        id: track.album_id,
        name: track.album_name,
        cover: track.album_image,
      };
    }
  });
  const albums = Object.values(albumsMap);

  return (
    <>
    <header/>
    <div className={styles.playlistContainer}>
      <div className={styles.playlistHeader}>
        <h1>{playlist.name}</h1>
        <p>{playlist.tracks.length} tracks</p>
      </div>

      <h2 className={styles.sectionTitle}>Albums in this playlist</h2>
      <div className={styles.albumsGrid}>
        {albums.map((album) => (
          <div
            key={album.id}
            className={styles.albumCard}
            onClick={() => navigate(`/album/${album.id}`)}
          >
            <img
              src={album.cover}
              alt={album.name}
              className={styles.albumCover}
            />
            <h3 className={styles.albumName}>{album.name}</h3>
          </div>
        ))}
      </div>
    </div>

    </>
  );
  
}

export default PlaylistDetails;
