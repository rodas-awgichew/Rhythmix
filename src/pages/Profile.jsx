import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import UserProfile from "../components/UserProfile";
import TrackCard from "../components/TrackCard";

export default function Profile() {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: 24 }}>
        <Header />
        <UserProfile />
        <h3>Recently Played Tracks</h3>
        <div>
          <TrackCard />
          <TrackCard />
        </div>
      </main>
    </div>
  );
}
