import { useContext } from "react";

import {
  AuthContext,
} from "../../context/AuthContext";

const Navbar = () => {
  const { user } =
    useContext(AuthContext);

  return (
    <div
      style={{
        background: "#111827",

        padding: "20px",

        display: "flex",

        justifyContent:
          "space-between",

        alignItems: "center",

        borderBottom:
          "1px solid #334155",
      }}
    >
      <div>
        <h2>
          ⚡ EPIC Workflow
        </h2>

        <p
          style={{
            color:
              "#94a3b8",
          }}
        >
          Analog Layout
          Automation
        </p>
      </div>

      <div>
        <h3>
          {user?.name}
        </h3>

        <p
          style={{
            color:
              "#94a3b8",
          }}
        >
          {
            user?.role
          }
        </p>
      </div>
    </div>
  );
};

const handleLogout = () => {
  window.location.href =
    "http://localhost:5000/api/auth/logout";
};

<button
  onClick={handleLogout}
>
  Logout
</button>

export default Navbar;