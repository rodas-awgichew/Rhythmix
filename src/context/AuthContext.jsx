// src/context/AuthContext.jsx
import React, { createContext, useReducer, useEffect } from "react";

const AuthContext = createContext();

const initialState = {
  token: localStorage.getItem("deezer_token") || null,
  user: null,
  loading: true,
};

function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, token: action.payload, loading: false };
    case "SET_USER":
      return { ...state, user: action.payload, loading: false };
    case "LOGOUT":
      localStorage.removeItem("deezer_token");
      return { token: null, user: null, loading: false };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Fetch user info if token exists
  useEffect(() => {
    const fetchUser = async () => {
      if (state.token) {
        try {
          const res = await fetch(
            `https://api.deezer.com/user/me?access_token=${state.token}`
          );
          const data = await res.json();
          if (data.error) {
            dispatch({ type: "LOGOUT" });
          } else {
            dispatch({ type: "SET_USER", payload: data });
          }
        } catch (err) {
          dispatch({ type: "LOGOUT" });
        }
      } else {
        dispatch({ type: "LOGOUT" });
      }
    };

    fetchUser();
  }, [state.token]);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
