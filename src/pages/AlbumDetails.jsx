import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "../components/Cards.module.css";

function AlbumDetails({ setCurrentTrack }) {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetch(`https://api.jamendo.com/v3.0/albums/?client_id=0298b9c6&id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.results.length > 0) setAlbum(data.results[0]);
      });

    fetch(
      `https://api.jamendo.com/v3.0/tracks/?client_id=0298b9c6&album_id=${id}`
    )
      .then((res) => res.json())
      .then((data) => setTracks(data.results));
  }, [id]);

  if (!album) return <p>Loading...</p>;

  return (
    <div className={styles.albumContainer}>
      <div className={styles.albumHeader}>
        <h1>{album.name}</h1>
        <img src={album.image} alt={album.name} className="rounded my-4" />
        <p>Released: {album.releasedate}</p>
      </div>

      <h2 className="mt-6">Tracks</h2>
      <ul className={styles.trackList}>
        {tracks.map((track) => (
          <li key={track.id} className={styles.trackItem}>
            <div className={styles.trackMeta}>
              
              <div>
                <p className={styles.trackName}>{track.name}</p>
                <p className={styles.artistName}>{track.artist_name}</p>
              </div>
            </div>

            <button
              className={styles.playBtn}
              onClick={() => setCurrentTrack(track)}
            >
               ▶ 
            </button>
            
            
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AlbumDetails;
