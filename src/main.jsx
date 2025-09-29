// // src/main.jsx
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App.jsx";
// import { AuthProvider } from "./context/AuthContext.jsx";
// import { BrowserRouter } from 'react-router-dom'

// import { MockAuthProvider } from "./context/MockAuthContext.jsx"; // ✅ use moc

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <BrowserRouter>
//     <MockAuthProvider>
//       <App />
//     </MockAuthProvider>
//     </BrowserRouter>
// );

// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { MockAuthProvider } from "./context/MockAuthContext"; // still using mock

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MockAuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MockAuthProvider>
  </React.StrictMode>
);
