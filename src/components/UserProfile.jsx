// src/components/UserProfile.jsx
export default function UserProfile({ name = "Jane Doe", followers = 1234 }) {
    return (
      <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
        <div style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          backgroundColor: "#ddd",
          marginRight: 16
        }} />
        <div>
          <h3>{name}</h3>
          <p>{followers} followers</p>
        </div>
      </div>
    );
  }
  