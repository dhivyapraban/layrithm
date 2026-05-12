import { useContext, useState, useRef, useEffect } from "react";

import { AuthContext }
from "../../context/AuthContext";

const Topbar = () => {
  const { user } =
    useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const initial = (user?.name || "?")[0]?.toUpperCase() || "?";

  return (
    <div className="topbar">
      <h2>
        Analog Layout Workflow
      </h2>

      <div className="topbar-right">
        <div ref={ref} style={{ position: "relative" }}>
          <button
            type="button"
            className="user-avatar-button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-haspopup="true"
            title="User menu"
          >
            <div className="user-avatar-circle">
              {initial}
            </div>
          </button>

          {open && (
            <div className="user-dropdown">
              <div className="user-dropdown-row">
                <span className="user-dropdown-label">Name</span>
                <span className="user-dropdown-value">
                  {user?.name || "-"}
                </span>
              </div>

              <div className="user-dropdown-row">
                <span className="user-dropdown-label">Email</span>
                <span className="user-dropdown-value">
                  {user?.email || "-"}
                </span>
              </div>

              <div className="user-dropdown-row">
                <span className="user-dropdown-label">Role</span>
                <span className="user-dropdown-value user-role-value">
                  {user?.role || "-"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Topbar;