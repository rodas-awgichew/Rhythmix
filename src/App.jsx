import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import PlaylistDetails from "./pages/PlaylistDetails";
import AlbumDetails from "./pages/AlbumDetails";
import Header from "./components/Header";
import MiniPlayer from "./components/MiniPlayer";
import Login from "./pages/Login";
import Callback from "./pages/Callback";
import Search from "./pages/Search";
import Favorites from "./pages/Favorites";
import RecentlyPlayed from "./pages/RecentlyPlayed";

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(null);

  return (
    <div className="app-container">
      <Header />
      <main style={{ padding: "0", marginBottom: "80px" }}>
        <Routes>
          {/* Login & Callback (unused for now) */}
          <Route path="/login" element={<Login />} />
          <Route path="/callback" element={<Callback />} />

          {/* Playlist and Album pages */}
          <Route
            path="/playlist/:id"
            element={<PlaylistDetails setCurrentTrack={setCurrentTrack} />}
          />
          <Route
            path="/album/:id"
            element={<AlbumDetails setCurrentTrack={setCurrentTrack} />}
          />
          <Route
            path="/search"
            element={<Search setCurrentTrack={setCurrentTrack} />}
          />
          <Route
            path="/favorites"
            element={<Favorites setCurrentTrack={setCurrentTrack} />}
          />
          <Route
            path="/recently-played"
            element={<RecentlyPlayed setCurrentTrack={setCurrentTrack} />}
          />

          {/* Dashboard - always accessible for now */}
          <Route
            path="/dashboard"
            element={<Dashboard setCurrentTrack={setCurrentTrack} />}
          />

          {/* Redirect unknown routes to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>

      {/* MiniPlayer visible at the bottom */}
      <MiniPlayer track={currentTrack} />
    </div>
  );
}
