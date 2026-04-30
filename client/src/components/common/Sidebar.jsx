import {
  LayoutDashboard,
  Boxes,
  GitBranch,
  Users,
  BarChart3,
  LogOut,
  ShieldCheck,
} from "lucide-react";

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

  return (
    <aside
      className="sidebar"
      style={{
        minWidth:
          "260px",

        maxWidth:
          "260px",

        background:
          "linear-gradient(180deg, #0f172a 0%, #111827 100%)",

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
            ⚡ LAYRITHM
          </h1>

          <p
            style={{
              color:
                "#64748b",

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
          {navItems.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <button
                  key={
                    item.name
                  }
                  onClick={() =>
                    scrollToSection(
                      item.target
                    )
                  }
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
                      "#cbd5e1",
                  }}

                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      "rgba(59,130,246,0.12)";

                    e.currentTarget.style.color =
                      "#ffffff";

                    e.currentTarget.style.transform =
                      "translateX(4px)";
                  }}

                  onMouseLeave={(e) => {
                    e.currentTarget.style.background =
                      "transparent";

                    e.currentTarget.style.color =
                      "#cbd5e1";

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
                      {
                        item.name
                      }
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
              "#dc2626",

            color:
              "white",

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