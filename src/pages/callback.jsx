// src/pages/Callback.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Callback = () => {
  const navigate = useNavigate();

 useEffect(() => {
  const hash = window.location.hash; // #access_token=...
  const params = new URLSearchParams(hash.replace("#", "?"));
  const token = params.get("access_token");

  if (token) {
    localStorage.setItem("jamendoToken", token);
    navigate("/dashboard");
  } else {
    navigate("/login");
  }
}, []);

  return <p>Authenticating...</p>;
};

export default Callback;
