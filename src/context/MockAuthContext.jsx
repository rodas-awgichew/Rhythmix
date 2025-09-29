// src/context/MockAuthContext.jsx
import React, { createContext, useReducer, useEffect } from "react";

const MockAuthContext = createContext();

const initialState = {
  token: "mock_token_123", // pretend we got this from Deezer
  user: null,
  loading: true,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, token: action.payload, loading: false };
    case "SET_USER":
      return { ...state, user: action.payload, loading: false };
    case "LOGOUT":
      return { token: null, user: null, loading: false };
    default:
      return state;
  }
}

export const MockAuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Simulate fetching user from API
  useEffect(() => {
    if (state.token) {
      // simulate async call
      setTimeout(() => {
        dispatch({
          type: "SET_USER",
          payload: {
            id: 123456,
            name: "Mock User",
            email: "mockuser@example.com",
            picture: "https://via.placeholder.com/150",
          },
        });
      }, 1000);
    } else {
      dispatch({ type: "LOGOUT" });
    }
  }, [state.token]);

  return (
    <MockAuthContext.Provider value={{ state, dispatch }}>
      {children}
    </MockAuthContext.Provider>
  );
};

export default MockAuthContext;
