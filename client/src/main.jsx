import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./styles.css";

import {
  BrowserRouter,
} from "react-router-dom";

import {
  AuthProvider,
} from "./context/AuthContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
<Toaster
  position="top-right"
  reverseOrder={false}
  toastOptions={{
    duration: 3500,

    style: {
      background:
        "linear-gradient(135deg, #121212, #1a1a1a)",

      color:
        "#f8fafc",

      border:
        "1px solid rgba(245,158,11,0.35)",

      borderRadius:
        "16px",

      padding:
        "14px 16px",

      fontSize:
        "14px",

      fontWeight:
        "500",

      boxShadow:
        "0 0 22px rgba(245,158,11,0.12)",
    },

    success: {
      iconTheme: {
        primary:
          "#22c55e",

        secondary:
          "#111111",
      },
    },

    error: {
      iconTheme: {
        primary:
          "#ef4444",

        secondary:
          "#111111",
      },
    },
  }}
/>

        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);