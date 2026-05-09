import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../components/common/DashboardLayout";
import { AuthContext } from "../context/AuthContext";
import { getEngineers } from "../api/userApi";

const EngineersPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [engineers, setEngineers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEngineers = async () => {
      try {
        const data = await getEngineers();
        setEngineers(data);
        setError("");
      } catch (err) {
        setError("Failed to load engineers");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEngineers();
  }, []);

  // Only managers can view all engineers' histories
  if (user?.role !== "manager") {
    return (
      <DashboardLayout>
        <div
          style={{
            padding: "40px",
            textAlign: "center",
            color: "#ef4444",
          }}
        >
          <p>Only managers can view engineer activity histories.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <p style={{ color: "#60a5fa", fontWeight: 700, marginBottom: "6px" }}>
              Team
            </p>
            <h1 style={{ fontSize: "30px", color: "#f8fafc", marginBottom: "8px" }}>
              Engineers
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>
              Click on an engineer to view their activity history.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            style={{
              background: "#1e293b",
              border: "1px solid rgba(148,163,184,0.25)",
              color: "#e2e8f0",
              padding: "10px 14px",
              borderRadius: "12px",
            }}
          >
            Back to Dashboard
          </button>
        </div>

        {loading ? (
          <div
            style={{
              border: "1px solid #263248",
              borderRadius: "18px",
              padding: "24px",
              color: "#cbd5e1",
              background: "#111827",
            }}
          >
            Loading engineers...
          </div>
        ) : error ? (
          <div
            style={{
              border: "1px solid rgba(239,68,68,0.45)",
              borderRadius: "18px",
              padding: "24px",
              color: "#fecaca",
              background: "rgba(127,29,29,0.35)",
            }}
          >
            {error}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "18px",
            }}
          >
            {engineers.length === 0 ? (
              <p style={{ color: "#94a3b8" }}>No engineers found.</p>
            ) : (
              engineers.map((engineer) => (
                <div
                  key={engineer._id}
                  onClick={() => navigate(`/engineers/${engineer._id}/history`)}
                  style={{
                    border: "1px solid #263248",
                    borderRadius: "18px",
                    background: "linear-gradient(145deg,#131c30,#0f172a)",
                    padding: "20px",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(145deg,#1a2442,#131c30)";
                    e.currentTarget.style.borderColor = "#3b82f6";
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 32px rgba(59,130,246,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "linear-gradient(145deg,#131c30,#0f172a)";
                    e.currentTarget.style.borderColor = "#263248";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Engineer Avatar */}
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "999px",
                      background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "24px",
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {engineer.name.charAt(0).toUpperCase()}
                  </div>

                  {/* Engineer Info */}
                  <div>
                    <p style={{ color: "#f8fafc", fontWeight: 700, fontSize: "18px" }}>
                      {engineer.name}
                    </p>
                    <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                      {engineer.email}
                    </p>
                  </div>

                  {/* Workload Status */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "999px",
                        background:
                          engineer.workloadStatus === "Balanced"
                            ? "#22c55e"
                            : engineer.workloadStatus === "Near Capacity"
                            ? "#f59e0b"
                            : "#ef4444",
                      }}
                    />
                    <p style={{ color: "#cbd5e1", fontSize: "13px" }}>
                      {engineer.workloadStatus}
                    </p>
                  </div>

                  {/* Capacity Bar */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                      }}
                    >
                      <p style={{ color: "#94a3b8", fontSize: "12px" }}>Capacity</p>
                      <p style={{ color: "#cbd5e1", fontSize: "12px", fontWeight: 600 }}>
                        {engineer.currentLoad} / {engineer.maxCapacity} hrs
                      </p>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: "6px",
                        borderRadius: "999px",
                        background: "rgba(148,163,184,0.15)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.min(
                            (engineer.currentLoad / engineer.maxCapacity) * 100,
                            100
                          )}%`,
                          height: "100%",
                          background:
                            engineer.workloadStatus === "Balanced"
                              ? "#22c55e"
                              : engineer.workloadStatus === "Near Capacity"
                              ? "#f59e0b"
                              : "#ef4444",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>

                  {/* View History Link */}
                  <p
                    style={{
                      color: "#60a5fa",
                      fontSize: "12px",
                      fontWeight: 600,
                      marginTop: "8px",
                    }}
                  >
                    View activity history →
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EngineersPage;
