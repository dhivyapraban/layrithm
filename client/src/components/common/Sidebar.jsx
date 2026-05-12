import {
  LayoutDashboard,
  Boxes,
  GitBranch,
  Users,
  BarChart3,
  LogOut,
  ShieldCheck,
  Clock3,
} from "lucide-react";
import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

const navItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    target: "dashboard-section",
  },

  {
    name: "Blocks",
    icon: Boxes,
    target: "blocks-section",
  },

  {
    name: "Workflow",
    icon: GitBranch,
    target: "workflow-section",
  },

  {
    name: "Your History",
    icon: Clock3,
    target: "/history",
  },

  {
    name: "Engineers",
    icon: Users,
    target: "engineers-section",
  },

  {
    name: "Analytics",
    icon: BarChart3,
    target: "analytics-section",
  },

  /* NEW WORKLOAD SECTION */

  {
    name: "Workloads",
    icon: BarChart3,
    target:
      "engineers-workload-section",
  },

  /* AUDIT TRAIL */

  {
    name: "Audit Trail",
    icon: ShieldCheck,
    target: "audit-section",
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const handleLogout =
    () => {
      window.location.href =
        "http://localhost:5000/api/auth/logout";
    };

  const scrollToSection =
    (id) => {
      const section =
        document.getElementById(
          id
        );

      if (section) {
        section.scrollIntoView({
          behavior:
            "smooth",

          block:
            "start",
        });
      }
    };

  const visibleNavItems = navItems.filter((item) => {
    if (user?.role !== "engineer") {
      return true;
    }

    return ![
      "Engineers",
      "Analytics",
      "Workloads",
      "Audit Trail",
    ].includes(item.name);
  });

  const isDashboardPage = location.pathname === "/dashboard";

  const navigateToDashboardSection = (section) => {
    if (isDashboardPage) {
      scrollToSection(section);
      return;
    }

    navigate("/dashboard", {
      state: {
        section,
      },
    });
  };

  return (
    <aside
      className="sidebar"
      style={{
        minWidth:
          "260px",

        maxWidth:
          "260px",

        background:
          "linear-gradient(180deg, #1a1a1a 0%, #111111 100%)",

        borderRight:
          "1px solid rgba(148,163,184,0.12)",

        padding:
          "28px 18px",

        display:
          "flex",

        flexDirection:
          "column",

        justifyContent:
          "space-between",

        position:
          "sticky",

        top: 0,

        height: "100vh",

        overflow:
          "hidden",
      }}
    >
      {/* TOP */}

      <div>
        {/* LOGO */}

        <div
          style={{
            marginBottom:
              "40px",
          }}
        >
          <h1
            style={{
              color:
                "white",

              fontSize:
                "24px",

              fontWeight:
                "800",

              marginBottom:
                "6px",
            }}
          >
            <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
  }}
>
  <img
    src="/logo.png"
    alt="LAYRITHM"
    style={{
      width: "34px",
      height: "34px",
      objectFit: "contain",
    }}
  />

  <div>
    <h1
      style={{
        fontSize: "20px",
        fontWeight: "800",
        color: "#ffffff",
        margin: 0,
      }}
    >
      LAYRITHM
    </h1>

    <p
      style={{
        margin: 0,
        fontSize: "11px",
        color: "#9ca3af",
      }}
    >
      Workflow Intelligence
    </p>
  </div>
</div>
          </h1>

          <p
            style={{
              color:
                "#b0b0b0",

              fontSize:
                "13px",

              lineHeight:
                "1.5",
            }}
          >
            Analog Layout
            Workflow
            Intelligence
          </p>
        </div>

        {/* NAVIGATION */}

        <nav
          style={{
            display:
              "flex",

            flexDirection:
              "column",

            gap: "10px",
          }}
        >
          {visibleNavItems.map(
            (item) => {
              const Icon =
                item.icon;
              const displayName =
                user?.role === "engineer" &&
                item.name === "Workflow"
                  ? "Workflow Board"
                  : item.name;

              const handleClick = (e) => {
                if (e && e.preventDefault) e.preventDefault();
                if (e && e.stopPropagation) e.stopPropagation();

                // Direct route targets (start with '/') should navigate directly
                if (item.target && typeof item.target === 'string' && item.target.startsWith('/')) {
                  navigate(item.target);
                  return;
                }

                if (item.name === "Engineers") {
                  navigate("/engineers");
                } else if (item.name === "Analytics") {
                  navigateToDashboardSection("analytics-section");
                } else if (item.name === "Workloads") {
                  navigateToDashboardSection("engineers-workload-section");
                } else if (item.name === "Audit Trail") {
                  navigateToDashboardSection("audit-section");
                } else if (item.name === "Blocks") {
                  navigateToDashboardSection("blocks-section");
                } else if (item.name === "Workflow") {
                  navigateToDashboardSection("workflow-section");
                } else {
                  navigateToDashboardSection(item.target);
                }
              };

              return (
                <button
                  type="button"
                  key={
                    item.name
                  }
                  onClick={(e) => handleClick(e)}
                  className="sidebar-link"
                  style={{
                    textDecoration:
                      "none",

                    background:
                      "transparent",

                    border:
                      "none",

                    width:
                      "100%",

                    cursor:
                      "pointer",

                    textAlign:
                      "left",

                    padding:
                      "12px 14px",

                    borderRadius:
                      "14px",

                    transition:
                      "all 0.25s ease",

                    color:
                      "#f5f5f5",
                  }}

                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      "rgba(251,191,36,0.12)";

                    e.currentTarget.style.color =
                      "#ffffff";

                    e.currentTarget.style.transform =
                      "translateX(4px)";
                  }}

                  onMouseLeave={(e) => {
                    e.currentTarget.style.background =
                      "transparent";

                    e.currentTarget.style.color =
                      "#f5f5f5";

                    e.currentTarget.style.transform =
                      "translateX(0px)";
                  }}
                >
                  <div
                    style={{
                      display:
                        "flex",

                      alignItems:
                        "center",

                      gap: "12px",

                      width:
                        "100%",
                    }}
                  >
                    <Icon
                      size={
                        18
                      }
                    />

                    <span
                      style={{
                        fontWeight:
                          "600",

                        fontSize:
                          "15px",
                      }}
                    >
                      {displayName}
                    </span>
                  </div>
                </button>
              );
            }
          )}
        </nav>
      </div>

      {/* FOOTER */}

      <div>
        <button
          onClick={
            handleLogout
          }
          style={{
            width: "100%",

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            gap: "10px",

            background:
              "#fb2424dd",

            color:
              "#ffffff",

            border:
              "none",

            padding:
              "14px",

            borderRadius:
              "14px",

            fontWeight:
              "600",

            cursor:
              "pointer",

            transition:
              "0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#f50b0b";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fb2424dd";
          }}
        >
          <LogOut
            size={18}
          />

          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;