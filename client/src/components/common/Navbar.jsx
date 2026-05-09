import { useContext } from "react";

import {
  AuthContext,
} from "../../context/AuthContext";

const Navbar = () => {
  const { user } =
    useContext(AuthContext);

  const handleLogout = () => {
    window.location.href =
      "http://localhost:5000/api/auth/logout";
  };

  return (
    <div
      style={{
        background: "#1a1a1a",

        padding: "20px",

        display: "flex",

        justifyContent:
          "space-between",

        alignItems: "center",

        borderBottom:
          "1px solid #334155",
      }}
    >
      {/* LEFT SECTION */}

      <div>
        <h2>
          ⚡ EPIC Workflow
        </h2>

        <p
          style={{
            color:
              "#f5f5f5",
          }}
        >
          Analog Layout
          Automation
        </p>
      </div>

      {/* RIGHT SECTION */}

      <div
        style={{
          display: "flex",

          alignItems: "center",

          gap: "20px",
        }}
      >
        <div>
          <h3>
            {user?.name}
          </h3>

          <p
            style={{
              color:
                "#f5f5f5",
            }}
          >
            {
              user?.role
            }
          </p>
        </div>

        <button
          onClick={
            handleLogout
          }
          style={{
            background:
              "#dc2626",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;