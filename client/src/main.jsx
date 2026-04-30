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
                "#111827",

              color:
                "#f8fafc",

              border:
                "1px solid rgba(148,163,184,0.15)",

              borderRadius:
                "16px",

              padding:
                "14px 16px",

              fontSize:
                "14px",

              fontWeight:
                "500",

              boxShadow:
                "0 10px 30px rgba(0,0,0,0.35)",
            },

            success: {
              iconTheme: {
                primary:
                  "#22c55e",

                secondary:
                  "#ffffff",
              },
            },

            error: {
              iconTheme: {
                primary:
                  "#ef4444",

                secondary:
                  "#ffffff",
              },
            },
          }}
        />

        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);