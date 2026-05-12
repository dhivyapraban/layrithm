import { useEffect, useCallback, useState, useContext } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import DashboardLayout from "../components/common/DashboardLayout";
import { AuthContext } from "../context/AuthContext";
import { getUserHistory } from "../api/userApi";

const formatDateTime = (value) => {
  if (!value) return "-";

  return new Date(value).toLocaleString([], {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const actionLabelMap = {
  BLOCK_ASSIGNED: "Assigned",
  BLOCK_REJECTED: "Rejected",
  BLOCK_APPROVED: "Approved",
  STAGE_UPDATED: "Stage Updated",
  BLOCK_CREATED: "Created",
  PROGRESS_UPDATED: "Progress Updated",
  COMMENT_ADDED: "Comment Added",
};

const blockStatusLabelMap = {
  "Not Started": "Not Started",
  "In Progress": "In Progress",
  "In Review": "In Review",
  Completed: "Completed",
  Rejected: "Rejected",
};

const getBlockStatusColor = (status) => {
  if (status === "Completed") {
    return {
      bg: "rgba(34, 197, 94, 0.12)",
      border: "rgba(34, 197, 94, 0.25)",
      text: "#22c55e",
    };
  }

  if (status === "In Progress") {
    return {
      bg: "rgba(251, 191, 36, 0.12)",
      border: "rgba(251, 191, 36, 0.25)",
      text: "#fbbf24",
    };
  }

  if (status === "In Review") {
    return {
      bg: "rgba(245, 158, 11, 0.12)",
      border: "rgba(245, 158, 11, 0.25)",
      text: "#f59e0b",
    };
  }

  if (status === "Rejected") {
    return {
      bg: "rgba(239, 68, 68, 0.12)",
      border: "rgba(239, 68, 68, 0.25)",
      text: "#ef4444",
    };
  }

  return {
    bg: "rgba(148, 163, 184, 0.12)",
    border: "rgba(148, 163, 184, 0.25)",
    text: "#94a3b8",
  };
};

const formatAssignedDate = (value) => {
  if (!value) return "-";

  return new Date(value).toLocaleDateString([], {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const getActionColor = (action) => {
  const colorMap = {
    BLOCK_APPROVED: {
      bg: "rgba(34, 197, 94, 0.12)",
      border: "rgba(34, 197, 94, 0.35)",
      text: "#22c55e",
    },
    BLOCK_REJECTED: {
      bg: "rgba(239, 68, 68, 0.12)",
      border: "rgba(239, 68, 68, 0.35)",
      text: "#ef4444",
    },
    BLOCK_ASSIGNED: {
      bg: "rgba(251, 191, 36, 0.12)",
      border: "rgba(251, 191, 36, 0.35)",
      text: "#fbbf24",
    },
    STAGE_UPDATED: {
      bg: "rgba(139, 92, 246, 0.12)",
      border: "rgba(139, 92, 246, 0.35)",
      text: "#8b5cf6",
    },
    BLOCK_CREATED: {
      bg: "rgba(148, 163, 184, 0.12)",
      border: "rgba(148, 163, 184, 0.35)",
      text: "#94a3b8",
    },
    PROGRESS_UPDATED: {
      bg: "rgba(249, 115, 22, 0.12)",
      border: "rgba(249, 115, 22, 0.35)",
      text: "#f97316",
    },
    COMMENT_ADDED: {
      bg: "rgba(106, 90, 205, 0.12)",
      border: "rgba(106, 90, 205, 0.35)",
      text: "#6a5acd",
    },
  };

  return (
    colorMap[action] || {
      bg: "rgba(251, 191, 36, 0.12)",
      border: "rgba(251, 191, 36, 0.35)",
      text: "#fbbf24",
    }
  );
};

const EngineerActivityTimeline = () => {
  const navigate = useNavigate();
  const { engineerId } = useParams();
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const [engineer, setEngineer] = useState(null);
  const [assignedBlocks, setAssignedBlocks] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Normalize assigned blocks (handle both block objects and assignment objects)
  const normalizedAssigned = assignedBlocks.map((item) => (item && item.block ? item.block : item));

  // Split assigned vs completed blocks (for engineers)
  const assignedNow = normalizedAssigned.filter((b) => b && b.status !== "Completed");
  const completedBlocks = normalizedAssigned.filter((b) => b && b.status === "Completed");

  // Determine whether manager is viewing another engineer's history
  const isViewingAnotherEngineer = Boolean(engineerId && user?.role === "manager" && user._id !== engineerId);

  // Filter timeline based on context:
  // - If a manager is viewing another engineer, show that engineer's stage updates
  // - If viewing own manager history, show manager actions
  // - Engineers see their own stage updates
  const visibleHistory = isViewingAnotherEngineer
    ? history.filter((e) => e.action === "STAGE_UPDATED")
    : (user?.role === "manager"
      ? history.filter((e) => ["BLOCK_CREATED", "BLOCK_ASSIGNED", "BLOCK_APPROVED", "BLOCK_REJECTED"].includes(e.action))
      : history.filter((e) => e.action === "STAGE_UPDATED"));

  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true);

      // Determine which user's history to fetch: route param takes precedence, otherwise use signed-in user (for /history)
      const targetId = engineerId || user?._id;

      if (!targetId) {
        setError("No user specified");
        setLoading(false);
        return;
      }

      // Access control: engineers can only view their own history
      if (user?.role === "engineer" && user._id !== targetId) {
        setError("You can only view your own activity history");
        setLoading(false);
        return;
      }

      const data = await getUserHistory(targetId);

      // When visiting /history (no param), prefer the client-side user object
      setEngineer(data.user || (user && { name: user.name, email: user.email, _id: user._id }));
      // For managers, include blocks they created as well as any assigned blocks
      if (user?.role === "manager") {
        const assigned = data.assignedBlocks || [];
        const created = data.createdBlocks || [];
        // Merge and dedupe by _id
        const combinedMap = {};
        assigned.concat(created).forEach((b) => {
          if (!b || !b._id) return;
          combinedMap[b._id] = b;
        });

        const combined = Object.values(combinedMap);
        setAssignedBlocks(combined);
      } else {
        setAssignedBlocks(data.assignedBlocks || []);
      }
      setHistory(data.history || []);
      setError("");
    } catch (err) {
      const status = err?.response?.status;

      if (status === 403) {
        setError("You are not authorized to view this user's history");
      } else if (status === 404) {
        setError("User not found");
      } else {
        setError("Failed to load user history");
      }
    } finally {
      setLoading(false);
    }
  }, [engineerId, user]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchHistory();
  }, [fetchHistory]);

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
            <p style={{ color: "#fbbf24", fontWeight: 700, marginBottom: "6px" }}>
              Activity History
            </p>
            <h1 style={{ fontSize: "30px", color: "#ffffff", marginBottom: "8px" }}>
              {engineer?.name || "Engineer Activity"}
            </h1>
            <p style={{ color: "#b6c1c1", fontSize: "14px" }}>
              {engineer?.email || ""}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(user?.role === "manager" ? "/engineers" : "/dashboard")}
            style={{
              background: "#171716",
              border: "1px solid #fbbf24",
              color: "#fbbf24",
              padding: "10px 14px",
              borderRadius: "12px",
            }}
          >
            Back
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
            Loading activity history...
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
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                border: "1px solid #7d7c39",
                borderRadius: "20px",
                background: "#151514",
                padding: "24px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", marginBottom: "18px" }}>
                <div>
                  <h2 style={{ fontSize: "22px", marginBottom: "8px", color: "#f8fafc" }}>
                    {user?.role === "manager" ? "Blocks Created & Assigned" : "Assigned Blocks"}
                  </h2>
                  <p style={{ color: "#939699", fontSize: "14px" }}>
                    {user?.role === "manager" 
                      ? "All blocks you created and assigned to engineers."
                      : "Blocks currently assigned to you."}
                  </p>
                </div>
                <div style={{ color: "#fbbf24", fontWeight: 700, alignSelf: "center" }}>
                  {normalizedAssigned.length} total
                </div>
              </div>

              {normalizedAssigned.length === 0 ? (
                <p style={{ color: "#c2cad4" }}>No blocks assigned yet.</p>
              ) : (
                <>
                  {user?.role === "engineer" && assignedNow.length > 0 && (
                    <div style={{ marginBottom: "20px" }}>
                      <h3 style={{ color: "#fbbf24", marginBottom: "12px", fontSize: "16px" }}>Currently Assigned</h3>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px" }}>
                        {assignedNow.map((block) => {
                          const statusColors = getBlockStatusColor(block.status);
                          return (
                            <div
                              key={block._id}
                              role="button"
                              tabIndex={0}
                              onClick={() =>
                                navigate(`/blocks/${block._id}`, {
                                  state: { from: location.pathname || `/engineers/${engineerId || user?._id}/history` },
                                })
                              }
                              onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                  event.preventDefault();
                                  navigate(`/blocks/${block._id}`, {
                                    state: { from: location.pathname || `/engineers/${engineerId || user?._id}/history` },
                                  });
                                }
                              }}
                              style={{
                                border: "1px solid rgba(210, 198, 19, 0.18)",
                                borderRadius: "16px",
                                background: "rgba(17, 18, 18, 0.7)",
                                padding: "16px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "12px",
                                cursor: "pointer",
                                transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
                              }}
                              onMouseEnter={(event) => {
                                event.currentTarget.style.borderColor = "rgba(251,191,36,0.45)";
                                event.currentTarget.style.transform = "translateY(-2px)";
                                event.currentTarget.style.boxShadow = "0 12px 28px rgba(42, 38, 15, 0.35)";
                              }}
                              onMouseLeave={(event) => {
                                event.currentTarget.style.borderColor = "rgba(184, 181, 148, 0.18)";
                                event.currentTarget.style.transform = "translateY(0)";
                                event.currentTarget.style.boxShadow = "none";
                              }}
                            >
                              <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "flex-start" }}>
                                <div>
                                  <p style={{ color: "#f8fafc", fontWeight: 700, fontSize: "16px", marginBottom: "4px" }}>
                                    {block.name}
                                  </p>
                                  <p style={{ color: "#dfe3e9", fontSize: "12px" }}>
                                    {block.type} · {block.complexity}
                                  </p>
                                </div>

                                <span style={{ fontSize: "12px", fontWeight: 700, color: statusColors.text, background: statusColors.bg, border: `1px solid ${statusColors.border}`, borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                                  {blockStatusLabelMap[block.status] || block.status || "Unknown"}
                                </span>
                              </div>

                              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", color: "#cbd5e1", fontSize: "13px" }}>
                                <div>
                                  <div style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>Estimated Hours</div>
                                  <div>{block.baseHours || "-"}h</div>
                                </div>
                                <div>
                                  <div style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>Due</div>
                                  <div>{formatAssignedDate(block.deadline)}</div>
                                </div>
                              </div>

                              {block.description && (
                                <p style={{ color: "#cbd5e1", fontSize: "13px", lineHeight: 1.6 }}>
                                  {block.description}
                                </p>
                              )}

                              {block.assignedBy && (
                                <div style={{ paddingTop: "8px", borderTop: "1px solid rgba(148,163,184,0.1)" }}>
                                  <p style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>Assigned by:</p>
                                  <p style={{ color: "#cbd5e1", fontSize: "13px" }}>{block.assignedBy.name || block.assignedBy}</p>
                                </div>
                              )}

                              <p style={{ color: "#fbbf24", fontSize: "12px", fontWeight: 700 }}>
                                View block details →
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {user?.role === "engineer" && completedBlocks.length > 0 && (
                    <div style={{ marginBottom: "20px" }}>
                      <h3 style={{ color: "#22c55e", marginBottom: "12px", fontSize: "16px" }}>Completed</h3>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px" }}>
                        {completedBlocks.map((block) => {
                          const statusColors = getBlockStatusColor(block.status);
                          return (
                            <div
                              key={block._id}
                              role="button"
                              tabIndex={0}
                              onClick={() => navigate(`/blocks/${block._id}`, { state: { from: location.pathname || `/engineers/${engineerId || user?._id}/history` } })}
                              onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                  event.preventDefault();
                                  navigate(`/blocks/${block._id}`, { state: { from: location.pathname || `/engineers/${engineerId || user?._id}/history` } });
                                }
                              }}
                              style={{ border: "1px solid rgba(210, 198, 19, 0.18)", borderRadius: "16px", background: "rgba(17, 18, 18, 0.7)", padding: "16px", cursor: "pointer" }}
                            >
                              <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "flex-start" }}>
                                <div>
                                  <p style={{ color: "#f8fafc", fontWeight: 700, fontSize: "16px", marginBottom: "4px" }}>{block.name}</p>
                                  <p style={{ color: "#dfe3e9", fontSize: "12px" }}>{block.type} · {block.complexity}</p>
                                </div>
                                <span style={{ fontSize: "12px", fontWeight: 700, color: statusColors.text, background: statusColors.bg, border: `1px solid ${statusColors.border}`, borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                                  {blockStatusLabelMap[block.status] || block.status || "Unknown"}
                                </span>
                              </div>
                              <div style={{ color: "#cbd5e1", fontSize: "13px", marginTop: "8px" }}>{block.description}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {user?.role === "manager" && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "14px" }}>
                      {normalizedAssigned.map((block) => {
                        const statusColors = getBlockStatusColor(block.status);
                        return (
                          <div
                            key={block._id}
                            role="button"
                            tabIndex={0}
                            onClick={() =>
                              navigate(`/blocks/${block._id}`, {
                                state: { from: location.pathname || `/engineers/${engineerId || user?._id}/history` },
                              })
                            }
                              onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                  event.preventDefault();
                                  navigate(`/blocks/${block._id}`, {
                                    state: { from: location.pathname || `/engineers/${engineerId || user?._id}/history` },
                                  });
                                }
                              }}
                            style={{
                              border: "1px solid rgba(210, 198, 19, 0.18)",
                              borderRadius: "16px",
                              background: "rgba(17, 18, 18, 0.7)",
                              padding: "16px",
                              display: "flex",
                              flexDirection: "column",
                              gap: "12px",
                              cursor: "pointer",
                              transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
                            }}
                            onMouseEnter={(event) => {
                              event.currentTarget.style.borderColor = "rgba(251,191,36,0.45)";
                              event.currentTarget.style.transform = "translateY(-2px)";
                              event.currentTarget.style.boxShadow = "0 12px 28px rgba(42, 38, 15, 0.35)";
                            }}
                            onMouseLeave={(event) => {
                              event.currentTarget.style.borderColor = "rgba(184, 181, 148, 0.18)";
                              event.currentTarget.style.transform = "translateY(0)";
                              event.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "flex-start" }}>
                              <div>
                                <p style={{ color: "#f8fafc", fontWeight: 700, fontSize: "16px", marginBottom: "4px" }}>
                                  {block.name}
                                </p>
                                <p style={{ color: "#dfe3e9", fontSize: "12px" }}>
                                  {block.type} · {block.complexity}
                                </p>
                              </div>

                              <span style={{ fontSize: "12px", fontWeight: 700, color: statusColors.text, background: statusColors.bg, border: `1px solid ${statusColors.border}`, borderRadius: "999px", padding: "4px 10px", whiteSpace: "nowrap" }}>
                                {blockStatusLabelMap[block.status] || block.status || "Unknown"}
                              </span>
                            </div>

                            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", color: "#cbd5e1", fontSize: "13px" }}>
                              <div>
                                <div style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>Estimated Hours</div>
                                <div>{block.baseHours || "-"}h</div>
                              </div>
                              <div>
                                <div style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>Due</div>
                                <div>{formatAssignedDate(block.deadline)}</div>
                              </div>
                            </div>

                            {block.description && (
                              <p style={{ color: "#cbd5e1", fontSize: "13px", lineHeight: 1.6 }}>
                                {block.description}
                              </p>
                            )}

                            {block.assignedTo && (
                              <div style={{ paddingTop: "8px", borderTop: "1px solid rgba(148,163,184,0.1)" }}>
                                <p style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>Assigned to:</p>
                                <p style={{ color: "#fbbf24", fontWeight: 600, fontSize: "13px" }}>
                                  {block.assignedTo.name || block.assignedTo}
                                </p>
                              </div>
                            )}

                            <p style={{ color: "#fbbf24", fontSize: "12px", fontWeight: 700 }}>
                              View block details →
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>

            <div
              style={{
                border: "1px solid #e7c3237c",
                borderRadius: "20px",
                background: "#171716",
                padding: "24px",
              }}
            >
              <h2 style={{ fontSize: "22px", marginBottom: "18px", color: "#f8fafc" }}>
                {user?.role === "manager" ? "Management Activity" : "Stage Update History"}
              </h2>

              {visibleHistory.length === 0 ? (
                <p style={{ color: "#94a3b8" }}>No activity recorded yet.</p>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                    maxHeight: "560px",
                    overflowY: "auto",
                    paddingRight: "10px",
                  }}
                >
                  {visibleHistory.map((event, index) => {
                    const isLast = index === visibleHistory.length - 1;
                    const colors = getActionColor(event.action);

                    return (
                      <div
                        key={event._id || `${event.createdAt}-${index}`}
                        style={{ display: "flex", gap: "14px" }}
                      >
                        <div
                          style={{
                            position: "relative",
                            minWidth: "20px",
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          <span
                            style={{
                              width: "12px",
                              height: "12px",
                              borderRadius: "999px",
                              background: colors.text,
                              boxShadow: `0 0 0 4px ${colors.bg}`,
                              marginTop: "6px",
                              zIndex: 2,
                            }}
                          />

                          {!isLast && (
                            <span
                              style={{
                                position: "absolute",
                                top: "20px",
                                bottom: "-20px",
                                width: "2px",
                                background: "rgba(217, 222, 230, 0.35)",
                              }}
                            />
                          )}
                        </div>

                        <div
                          style={{
                            flex: 1,
                            border: "1px solid rgba(148,163,184,0.22)",
                            borderRadius: "14px",
                            padding: "14px 16px",
                            background: "#171716",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "10px",
                              flexWrap: "wrap",
                              marginBottom: "8px",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                              <span
                                style={{
                                  fontSize: "12px",
                                  fontWeight: 700,
                                  color: colors.text,
                                  background: colors.bg,
                                  border: `1px solid ${colors.border}`,
                                  borderRadius: "999px",
                                  padding: "4px 10px",
                                }}
                              >
                                {actionLabelMap[event.action] || event.action}
                              </span>
                            </div>

                            <span style={{ color: "#94a3b8", fontSize: "12px" }}>
                              {formatDateTime(event.createdAt)}
                            </span>
                          </div>

                          <p style={{ color: "#cbd5e1", lineHeight: 1.65, fontSize: "14px", marginBottom: "8px" }}>
                            {event.description}
                          </p>

                          {event.blockName && (
                            <p style={{ color: "#94a3b8", fontSize: "12px" }}>
                              Block: <strong>{event.blockName}</strong>
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EngineerActivityTimeline;
