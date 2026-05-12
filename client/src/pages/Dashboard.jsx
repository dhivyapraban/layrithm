import {
  useContext,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useLocation } from "react-router-dom";

import {
  AuthContext,
} from "../context/AuthContext";

import socket from "../socket";

import DashboardLayout from "../components/common/DashboardLayout";

import StatusChart from "../components/dashboard/StatusChart";

import {
  getManagerDashboard,
  getEngineerDashboard,
} from "../api/dashboardApi";

import {
  getBlocks,
} from "../api/blockApi";

import BlockForm from "../components/blocks/BlockForm";

import BlockTable from "../components/blocks/BlockTable";

import KanbanBoard from "../components/workflow/KanbanBoard";

import ActivityPanel from "../components/activity/ActivityPanel";

const Dashboard = () => {
  const { user } =
    useContext(AuthContext);
  const location = useLocation();

  const [stats, setStats] =
    useState(null);

  const [blocks, setBlocks] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const fetchDashboard = useCallback(async () => {
      try {
        let data;

        if (
          user.role ===
          "manager"
        ) {
          data =
            await getManagerDashboard();
        } else {
          data =
            await getEngineerDashboard();
        }

        setStats(data);
      } catch (error) {
        console.log(error);
      }
    }, [user]);

  const fetchBlocks = useCallback(async () => {
      try {
        const data =
          await getBlocks();

        setBlocks(data);
      } catch (error) {
        console.log(error);
      }
    }, []);

  useEffect(() => {
    if (!user) return;

    const init = async () => {
      await fetchDashboard();
      await fetchBlocks();
    };

    init();
  }, [user, fetchDashboard, fetchBlocks]);

  useEffect(() => {
    const section = location.state?.section;

    if (!section) return;

    const timer = window.setTimeout(() => {
      const element = document.getElementById(section);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.state?.section, blocks, stats]);

  useEffect(() => {
    if (!user) return;

    const handleBlocks = () => {
      fetchBlocks();
      fetchDashboard();
    };

    const handleActivity = () => {
      fetchDashboard();
    };

    socket.on("blocksUpdated", handleBlocks);
    socket.on("activityUpdated", handleActivity);
    socket.on("workloadUpdated", ({ engineer }) => {
      setStats((s) => {
        if (!s || !s.engineerWorkloads) return s;

        const updated = s.engineerWorkloads.map((e) =>
          e._id.toString() === engineer._id.toString()
            ? { ...e, ...engineer }
            : e
        );

        return { ...s, engineerWorkloads: updated };
      });
    });

    return () => {
      socket.off("blocksUpdated", handleBlocks);
      socket.off("activityUpdated", handleActivity);
      socket.off("workloadUpdated");
    };
  }, [user, fetchDashboard, fetchBlocks]);

  if (!user) {
    return (
      <div
        style={{
          padding: "40px",
          color: "white",
        }}
      >
        Loading...
      </div>
    );
  }

  let filteredBlocks = blocks.filter((block) =>
    block.name.toLowerCase().includes(search.toLowerCase())
  );

  // If the signed-in user is an engineer, only show blocks assigned to them
  if (user.role === "engineer") {
    filteredBlocks = filteredBlocks.filter((block) => {
      const assigned = block.assignedEngineer;
      const assignedId = assigned?._id || assigned;
      return String(assignedId) === String(user._id);
    });
  }

    const getLoadColor = (
  utilization
) => {
  if (
    utilization >= 90
  )
    return "#ef4444";

  if (
    utilization >= 75
  )
    return "#f59e0b";

  return "#22c55e";
};

  return (
    <DashboardLayout>
      <div className="page-content">
        {/* HEADER */}

        <div
          id="dashboard-section"
          style={{
            marginBottom:
              "32px",
          }}
        >
          <h1
            style={{
              fontSize:
                "clamp(28px, 4vw, 42px)",

              fontWeight:
                "800",

              color: "white",

              marginBottom:
                "8px",
            }}
          >
            Welcome,{" "}
            {user.name}
          </h1>

          <p
            style={{
              color:
                "#f5f5f5",

              fontSize:
                "16px",
            }}
          >
            {user.role ===
            "manager"
              ? "LAYRITHM Control Center"
              : "LAYRITHM Engineer Workspace"}
          </p>
        </div>

        {/* METRICS */}

        <div className="metrics-grid">
          {user.role ===
            "manager" && (
            <>
              <div className="metric-card">
                <div className="metric-title">
                  Total Blocks
                </div>

                <div className="metric-value">
                  {
                    stats?.totalBlocks
                  }
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-title">
                  Pending
                  Approvals
                </div>

                <div className="metric-value">
                  {
                    stats?.pendingApprovals
                  }
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-title">
                  Unassigned
                  Blocks
                </div>

                <div className="metric-value">
                  {
                    stats?.unassignedBlocks
                  }
                </div>
              </div>
            </>
          )}

          {user.role ===
            "engineer" && (
            <>
              <div className="metric-card">
                <div className="metric-title">
                  Assigned
                  Blocks
                </div>

                <div className="metric-value">
                  {
                    stats?.totalAssigned
                  }
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-title">
                  Completed
                  Blocks
                </div>

                <div className="metric-value">
                  {
                    stats?.completedBlocks
                  }
                </div>
              </div>
            </>
          )}
        </div>

{/* ENHANCED ANALYTICS */}

{user.role === "manager" && (
  <div
    id="analytics-section"
    className="form-container"
    style={{
      marginBottom: "32px",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "28px",
        flexWrap: "wrap",
        gap: "16px",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "clamp(20px, 2vw, 28px)",
            fontWeight: "800",
            marginBottom: "8px",
            color: "#ffffff",
          }}
        >
          Workflow Analytics
        </h2>

        <p
          style={{
            color: "#f5f5f5",
            fontSize: "15px",
          }}
        >
          Real-time workflow intelligence for layout automation tracking
        </p>
      </div>

      <div
        style={{
          padding: "10px 16px",
          borderRadius: "14px",
          background: "rgba(251,191,36,0.12)",
          border: "1px solid rgba(251,191,36,0.25)",
          color: "#fbbf24",
          fontWeight: "700",
          fontSize: "14px",
        }}
      >
        Live Monitoring Active
      </div>
    </div>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr",
        gap: "24px",
      }}
      className="analytics-grid"
    >
      {/* LEFT PANEL */}

      <div
        style={{
          background: "linear-gradient(145deg, #262626, #1a1a1a)",
          border: "1px solid rgba(148,163,184,0.12)",
          borderRadius: "24px",
          padding: "28px",
          minHeight: "420px",
        }}
      >
        <div
          style={{
            marginBottom: "20px",
          }}
        >
          <h3
            style={{
              fontSize: "22px",
              fontWeight: "700",
              marginBottom: "6px",
            }}
          >
            Workflow Status Distribution
          </h3>

          <p
            style={{
              color: "#f5f5f5",
              fontSize: "14px",
            }}
          >
            Track progression across workflow stages
          </p>
        </div>

        <StatusChart
          statusCounts={stats?.statusCounts}
        />
      </div>

      {/* RIGHT PANEL */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* SYSTEM HEALTH */}

        <div
          style={{
            background: "linear-gradient(145deg, #262626, #1a1a1a)",
            border: "1px solid rgba(148,163,184,0.12)",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            System Health
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "#f5f5f5" }}>
                  Completion Efficiency
                </span>

                <span
                  style={{
                    color: "#22c55e",
                    fontWeight: "700",
                  }}
                >
                  {stats?.totalBlocks
                    ? Math.round(
                        ((stats?.statusCounts?.Completed || 0) /
                          stats.totalBlocks) *
                          100
                      )
                    : 0}
                  %
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: "10px",
                  background: "#1f1f1f",
                  borderRadius: "999px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${
                      stats?.totalBlocks
                        ? Math.round(
                            ((stats?.statusCounts?.Completed || 0) /
                              stats.totalBlocks) *
                              100
                          )
                        : 0
                    }%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #22c55e, #4ade80)",
                  }}
                />
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span style={{ color: "#f5f5f5" }}>
                  Approval Load
                </span>

                <span
                  style={{
                    color: "#f59e0b",
                    fontWeight: "700",
                  }}
                >
                  {stats?.pendingApprovals || 0}
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: "10px",
                  background: "#1f1f1f",
                  borderRadius: "999px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.min(
                      (stats?.pendingApprovals || 0) * 20,
                      100
                    )}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* LIVE SUMMARY */}

        <div
          style={{
            background: "linear-gradient(145deg, #262626, #1a1a1a)",
            border: "1px solid rgba(148,163,184,0.12)",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            Live Workflow Snapshot
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <div
              style={{
                background: "rgba(251,191,36,0.1)",
                border: "1px solid rgba(251,191,36,0.18)",
                borderRadius: "18px",
                padding: "18px",
              }}
            >
              <div
                style={{
                  color: "#fbbf24",
                  fontSize: "13px",
                  marginBottom: "10px",
                }}
              >
                In Progress
              </div>

              <div
                style={{
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                {stats?.statusCounts?.["In Progress"] || 0}
              </div>
            </div>

            <div
              style={{
                background: "rgba(168,85,247,0.1)",
                border: "1px solid rgba(168,85,247,0.18)",
                borderRadius: "18px",
                padding: "18px",
              }}
            >
              <div
                style={{
                  color: "#d8b4fe",
                  fontSize: "13px",
                  marginBottom: "10px",
                }}
              >
                LVS Stage
              </div>

              <div
                style={{
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                {stats?.statusCounts?.LVS || 0}
              </div>
            </div>

            <div
              style={{
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.18)",
                borderRadius: "18px",
                padding: "18px",
              }}
            >
              <div
                style={{
                  color: "#86efac",
                  fontSize: "13px",
                  marginBottom: "10px",
                }}
              >
                Completed
              </div>

              <div
                style={{
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                {stats?.statusCounts?.Completed || 0}
              </div>
            </div>

            <div
              style={{
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.18)",
                borderRadius: "18px",
                padding: "18px",
              }}
            >
              <div
                style={{
                  color: "#fca5a5",
                  fontSize: "13px",
                  marginBottom: "10px",
                }}
              >
                Unassigned
              </div>

              <div
                style={{
                  fontSize: "34px",
                  fontWeight: "800",
                }}
              >
                {stats?.unassignedBlocks || 0}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

{/* ENGINEER WORKLOAD VISUALIZATION */}

{user.role === "manager" && (
  <div
    id="engineers-workload-section"
    style={{
      marginBottom: "48px",
    }}
  >
    {/* HEADER */}

    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "30px",
            fontWeight: "800",
            marginBottom: "8px",
            color: "#ffffff",
          }}
        >
          Engineer Workload Visualization
        </h2>

        <p
          style={{
            color: "#f5f5f5",
            fontSize: "15px",
          }}
        >
          Monitor engineer capacity,
          workload utilization, and
          available bandwidth in
          real-time
        </p>
      </div>

      <div
        style={{
          padding: "10px 18px",
          borderRadius: "999px",
          background:
            "rgba(251,191,36,0.12)",
          border:
            "1px solid rgba(251,191,36,0.25)",
          color: "#fbbf24",
          fontWeight: "700",
          fontSize: "14px",
        }}
      >
        Smart Workforce Insights
      </div>
    </div>

    {/* CARDS */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "24px",
      }}
    >
      {stats?.engineerWorkloads?.map(
        (engineer) => (
          <div
            key={engineer._id}
            style={{
              background:
                "linear-gradient(145deg, #262626, #1a1a1a)",

              border:
                "1px solid rgba(148,163,184,0.12)",

              borderRadius:
                "28px",

              padding: "26px",

              boxShadow:
                "0 20px 50px rgba(0,0,0,0.30)",
            }}
          >
            {/* TOP */}

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems:
                  "center",
                marginBottom:
                  "22px",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize:
                      "22px",

                    fontWeight:
                      "700",

                    color:
                      "#ffffff",

                    marginBottom:
                      "6px",
                  }}
                >
                  {engineer.name}
                </h3>

                <p
                  style={{
                    color:
                      "#f5f5f5",

                    fontSize:
                      "13px",
                  }}
                >
                  Engineering Resource
                </p>
              </div>

              <div
                style={{
                  padding:
                    "8px 14px",

                  borderRadius:
                    "999px",

                  background: `${getLoadColor(
                    engineer.utilization
                  )}20`,

                  border: `1px solid ${getLoadColor(
                    engineer.utilization
                  )}40`,

                  color:
                    getLoadColor(
                      engineer.utilization
                    ),

                  fontWeight:
                    "700",

                  fontSize:
                    "12px",
                }}
              >
                {
                  engineer.workloadStatus
                }
              </div>
            </div>

            {/* UTILIZATION BAR */}

            <div
              style={{
                marginBottom:
                  "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  marginBottom:
                    "10px",
                }}
              >
                <span
                  style={{
                    color:
                      "#f5f5f5",

                    fontSize:
                      "14px",
                  }}
                >
                  Capacity Utilization
                </span>

                <span
                  style={{
                    color:
                      getLoadColor(
                        engineer.utilization
                      ),

                    fontWeight:
                      "700",
                  }}
                >
                  {
                    engineer.utilization
                  }
                  %
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: "14px",
                  background:
                    "#1f1f1f",
                  borderRadius:
                    "999px",
                  overflow:
                    "hidden",
                }}
              >
                <div
                  style={{
                    width: `${engineer.utilization}%`,
                    height: "100%",

                    background: `linear-gradient(90deg, ${getLoadColor(
                      engineer.utilization
                    )}, ${getLoadColor(
                      engineer.utilization
                    )}cc)`,

                    transition:
                      "0.4s ease",
                  }}
                />
              </div>
            </div>

            {/* STATS */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(110px, 1fr))",
                gap: "14px",
              }}
            >
              {/* USED */}

              <div
                style={{
                  background:
                    "rgba(239,68,68,0.1)",

                  border:
                    "1px solid rgba(239,68,68,0.2)",

                  borderRadius:
                    "18px",

                  padding: "16px",
                }}
              >
                <div
                  style={{
                    color:
                      "#fca5a5",

                    fontSize:
                      "12px",

                    marginBottom:
                      "8px",
                  }}
                >
                  Used
                </div>

                <div
                  style={{
                    fontSize:
                      "28px",

                    fontWeight:
                      "800",
                  }}
                >
                  {
                    engineer.currentLoad
                  }h
                </div>
              </div>

              {/* AVAILABLE */}

              <div
                style={{
                  background:
                    "rgba(34,197,94,0.1)",

                  border:
                    "1px solid rgba(34,197,94,0.2)",

                  borderRadius:
                    "18px",

                  padding: "16px",
                }}
              >
                <div
                  style={{
                    color:
                      "#86efac",

                    fontSize:
                      "12px",

                    marginBottom:
                      "8px",
                  }}
                >
                  Available
                </div>

                <div
                  style={{
                    fontSize:
                      "28px",

                    fontWeight:
                      "800",
                  }}
                >
                  {
                    engineer.availableCapacity.toFixed(2)
                  }h
                </div>
              </div>

              {/* CAPACITY */}

              <div
                style={{
                  background:
                      "rgba(251,191,36,0.1)",

                  border:
                    "1px solid rgba(251,191,36,0.2)",

                  borderRadius:
                    "18px",

                  padding: "16px",
                }}
              >
                <div
                  style={{
                    color:
                      "#fbbf24",

                    fontSize:
                      "12px",

                    marginBottom:
                      "8px",
                  }}
                >
                  Capacity
                </div>

                <div
                  style={{
                    fontSize:
                      "28px",

                    fontWeight:
                      "800",
                  }}
                >
                  {
                    engineer.maxCapacity
                  }h
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  </div>
)}

{/* ACTIVITY LOGS */}

{user.role === "manager" && (
  <div
    id="audit-section"
    style={{
      marginBottom: "48px",
    }}
  >
    {/* HEADER */}

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
        marginBottom: "22px",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "30px",
            fontWeight: "800",
            marginBottom: "8px",
            color: "#ffffff",
          }}
        >
          Workflow Audit Trail
        </h2>

        <p
          style={{
            color: "#f5f5f5",
            fontSize: "15px",
          }}
        >
          Real-time activity tracking and workflow traceability across the
          LAYRITHM platform
        </p>
      </div>

      {/* LIVE BADGE */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "10px 18px",
          borderRadius: "999px",
          background: "rgba(34,197,94,0.12)",
          border: "1px solid rgba(34,197,94,0.25)",
          color: "#4ade80",
          fontWeight: "700",
          fontSize: "14px",
        }}
      >
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#22c55e",
            boxShadow: "0 0 10px #22c55e",
          }}
        />

        LIVE TRACEABILITY
      </div>
    </div>

    {/* PANEL */}

    <div
      style={{
        background:
          "linear-gradient(145deg, #262626, #1a1a1a)",

        border:
          "1px solid rgba(148,163,184,0.12)",

        borderRadius: "28px",

        padding: "28px",

        boxShadow:
          "0 20px 50px rgba(0,0,0,0.35)",

        position: "relative",

        overflow: "hidden",
      }}
    >

      {/* TIMELINE */}

      <div
        style={{
          position: "absolute",
          top: "90px",
          left: "42px",
          width: "2px",
          height: "calc(100% - 120px)",
          background:
            "linear-gradient(to bottom, rgba(216, 207, 207, 0.55), rgba(255, 255, 255, 0))",
        }}
      />

      {/* CONTENT */}

      <div
        style={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <ActivityPanel />
      </div>
    </div>
  </div>
)}

{/* CREATE BLOCK */}

{user.role === "manager" && (
  <div
    id="blocks-section"
    style={{
      marginBottom: "50px",
    }}
  >
    {/* HEADER */}

    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "32px",
            fontWeight: "800",
            marginBottom: "8px",
            color: "#ffffff",
          }}
        >
          Create Workflow Block
        </h2>

        <p
          style={{
            color: "#f5f5f5",
            fontSize: "15px",
          }}
        >
          Configure and initialize a
          new analog layout workflow
          pipeline
        </p>
      </div>

      <div
        style={{
          padding: "10px 16px",
          borderRadius: "14px",
          background:
            "rgba(251,191,36,0.12)",
          border:
            "1px solid rgba(251,191,36,0.25)",
          color: "#fbbf24",
          fontWeight: "700",
          fontSize: "14px",
        }}
      >
        Workflow Initialization
      </div>
    </div>

    {/* MAIN GRID */}

    <div
      className="create-block-grid"
      style={{
        display: "grid",
        gridTemplateColumns:
          "1.5fr 0.8fr",
        gap: "24px",
      }}
    >
      {/* LEFT PANEL */}

      <div
        className="form-container"
        style={{
          padding: "32px",
          borderRadius: "28px",
          background:
            "linear-gradient(145deg, #262626, #1a1a1a)",
          border:
            "1px solid rgba(148,163,184,0.12)",
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            marginBottom: "28px",
          }}
        >
          <h3
            style={{
              fontSize: "22px",
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            Block Configuration
          </h3>

          <p
            style={{
              color: "#f5f5f5",
              fontSize: "14px",
            }}
          >
            Define workflow parameters
            and engineering metadata
          </p>
        </div>

        <BlockForm
          refreshBlocks={
            fetchBlocks
          }
        />
      </div>

      {/* RIGHT PANEL */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* INFO CARD */}

        <div
          style={{
            background:
              "linear-gradient(145deg, #262626, #1a1a1a)",
            border:
              "1px solid rgba(148,163,184,0.12)",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          <h3
            style={{
              fontSize: "22px",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            Workflow Guide
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection:
                "column",
              gap: "18px",
            }}
          >
            {[
              {
                title:
                  "Define Complexity",
                desc:
                  "Set block complexity to estimate workflow load.",
              },

              {
                title:
                  "Set Tech Node",
                desc:
                  "Specify fabrication process node accurately.",
              },

              {
                title:
                  "Estimate Area",
                desc:
                  "Provide realistic layout area projections.",
              },

              {
                title:
                  "Workflow Assignment",
                desc:
                  "Engineers can later be mapped dynamically.",
              },
            ].map(
              (
                item,
                i
              ) => (
                <div
                  key={i}
                  style={{
                    display:
                      "flex",
                    gap: "14px",
                    alignItems:
                      "flex-start",
                  }}
                >
                  <div
                    style={{
                      minWidth:
                        "34px",
                      height:
                        "34px",
                      borderRadius:
                        "12px",
                      background:
                        "rgba(251,191,36,0.12)",
                      border:
                        "1px solid rgba(251,191,36,0.22)",
                      display:
                        "flex",
                      alignItems:
                        "center",
                      justifyContent:
                        "center",
                      color:
                        "#fbbf24",
                      fontWeight:
                        "700",
                    }}
                  >
                    {i + 1}
                  </div>

                  <div>
                    <div
                      style={{
                        fontWeight:
                          "700",
                        marginBottom:
                          "4px",
                      }}
                    >
                      {
                        item.title
                      }
                    </div>

                    <div
                      style={{
                        color:
                          "#f5f5f5",
                        fontSize:
                          "14px",
                        lineHeight:
                          "1.5",
                      }}
                    >
                      {
                        item.desc
                      }
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* LIVE INFO */}

        <div
          style={{
            background:
              "linear-gradient(145deg, #262626, #1a1a1a)",
            border:
              "1px solid rgba(148,163,184,0.12)",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          <h3
            style={{
              fontSize: "22px",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            Workflow Insights
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection:
                "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                background:
                  "rgba(251,191,36,0.1)",
                border:
                  "1px solid rgba(251,191,36,0.2)",
                borderRadius:
                  "18px",
                padding: "18px",
              }}
            >
              <div
                style={{
                  color:
                    "#fbbf24",
                  fontSize:
                    "13px",
                  marginBottom:
                    "10px",
                }}
              >
                Total Active
                Blocks
              </div>

              <div
                style={{
                  fontSize:
                    "38px",
                  fontWeight:
                    "800",
                }}
              >
                {stats?.totalBlocks ||
                  0}
              </div>
            </div>

            <div
              style={{
                background:
                  "rgba(245,158,11,0.1)",
                border:
                  "1px solid rgba(245,158,11,0.2)",
                borderRadius:
                  "18px",
                padding: "18px",
              }}
            >
              <div
                style={{
                  color:
                    "#fbbf24",
                  fontSize:
                    "13px",
                  marginBottom:
                    "10px",
                }}
              >
                Pending Reviews
              </div>

              <div
                style={{
                  fontSize:
                    "38px",
                  fontWeight:
                    "800",
                }}
              >
                {stats?.pendingApprovals ||
                  0}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

        {/* BLOCK TABLE */}

        <div
          id="blocks-section"
          style={{
            marginBottom:
              "40px",
          }}
        >
          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              alignItems:
                "center",

              gap: "16px",

              flexWrap:
                "wrap",

              marginBottom:
                "20px",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize:
                    "24px",

                  marginBottom:
                    "6px",
                }}
              >
                Blocks
              </h2>

              <p
                style={{
                  color:
                    "#f5f5f5",
                }}
              >
                Monitor all
                workflow blocks
              </p>
            </div>

            <input
              type="text"
              placeholder="Search blocks..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="search-input"
              style={{
                maxWidth:
                  "320px",
              }}
            />
          </div>

          <div id="engineers-section"></div>

          <div className="table-responsive">
            <BlockTable
              blocks={
                filteredBlocks
              }
            />
          </div>
        </div>

        {/* WORKFLOW */}

        <div id="workflow-section">
          <div
            style={{
              marginBottom:
                "20px",
            }}
          >
            <h2
              style={{
                fontSize:
                  "24px",

                marginBottom:
                  "6px",
              }}
            >
              Workflow Board
            </h2>

            <p
              style={{
                color:
                  "#f5f5f5",
              }}
            >
              Track workflow
              progress across
              all stages
            </p>
          </div>

          <KanbanBoard
            blocks={filteredBlocks}
            refreshBlocks={
              fetchBlocks
            }
            isEngineer={
              user.role ===
              "engineer"
            }
            isManager={
              user.role ===
              "manager"
            }
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;