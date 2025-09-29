// src/pages/Login.jsx
import React from "react";

const clientId = "0298b9c6";
const redirectUri = "http://localhost:5178/callback";
const authUrl = `https://www.jamendo.com/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token&scope=basic`;

const Login = () => {
  const handleLogin = () => {
    const authUrl = `https://www.jamendo.com/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token&scope=basic`;
    window.location.href = authUrl;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login to Jamendo</h1>
      <button onClick={handleLogin} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Login with Jamendo
      </button>
    </div>
  );
};

export default Login;
