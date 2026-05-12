import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import DashboardLayout from "../components/common/DashboardLayout";
import socket from "../socket";
import { getBlockDetails } from "../api/blockApi";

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
  BLOCK_CREATED: "Created",
  ASSIGN_ENGINEER: "Assigned",
  WORKFLOW_UPDATED: "Status Changed",
  BLOCK_APPROVED: "Approved",
  BLOCK_REJECTED: "Rejected",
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
    ASSIGN_ENGINEER: {
      bg: "rgba(59, 130, 246, 0.12)",
      border: "rgba(59, 130, 246, 0.35)",
      text: "#3b82f6",
    },
    WORKFLOW_UPDATED: {
      bg: "rgba(139, 92, 246, 0.12)",
      border: "rgba(139, 92, 246, 0.35)",
      text: "#8b5cf6",
    },
    BLOCK_CREATED: {
      bg: "rgba(148, 163, 184, 0.12)",
      border: "rgba(148, 163, 184, 0.35)",
      text: "#94a3b8",
    },
  };

  return (
    colorMap[action] || {
      bg: "rgba(250, 232, 96, 0.12)",
      border: "rgba(250, 229, 96, 0.35)",
      text: "#020202",
    }
  );
};

const normalizeTimelineText = (text = "") => {
  return text.replace(/\bcreatiion\b/gi, "creation");
};

const BlockDetails = () => {
  const navigate = useNavigate();
  const { blockId } = useParams();
  const location = useLocation();

  const [block, setBlock] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDetails =
    useCallback(
      async (
        showLoading = true
      ) => {
        if (showLoading) {
          setLoading(true);
        }

        try {
          const data =
            await getBlockDetails(
              blockId
            );

          setBlock(data.block);
          setHistory(
            data.history || []
          );
          setError("");
        } catch (err) {
          const status =
            err?.response?.status;

          if (status === 403) {
            setError(
              "You are not authorized to view this block."
            );
          } else if (
            status === 404
          ) {
            setError(
              "Block not found."
            );
          } else {
            setError(
              "Failed to load block details."
            );
          }
        } finally {
          setLoading(false);
        }
      },
      [blockId]
    );

  useEffect(() => {
    const init = async () => {
      await fetchDetails();
    };

    init();
  }, [fetchDetails]);

  useEffect(() => {
    const onBlocksUpdated = (updatedBlock) => {
      if (!updatedBlock || !updatedBlock._id) return;

      if (String(updatedBlock._id) === String(blockId)) {
        fetchDetails(false);
      }
    };

    const onActivityUpdated = (activity) => {
      const activityBlockId =
        activity?.block?._id || activity?.block || null;

      if (!activityBlockId) return;

      if (String(activityBlockId) === String(blockId)) {
        fetchDetails(false);
      }
    };

    socket.on("blocksUpdated", onBlocksUpdated);
    socket.on("activityUpdated", onActivityUpdated);

    return () => {
      socket.off("blocksUpdated", onBlocksUpdated);
      socket.off("activityUpdated", onActivityUpdated);
    };
  }, [blockId, fetchDetails]);

  const timelineEvents = useMemo(() => {
    return history.map((entry) => ({
      ...entry,
      actionLabel:
        actionLabelMap[entry.action] ||
        entry.action ||
        "Updated",
    }));
  }, [history]);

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
              Block History
            </p>
            <h1 style={{ fontSize: "30px", color: "#f8fafc", marginBottom: "8px" }}>
              {block?.name || "Block Details"}
            </h1>
            <p style={{ color: "#ffffff", fontSize: "14px" }}>
              Full activity timeline for this block.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const from = location?.state?.from;

              if (from) {
                navigate(from);
              } else {
                navigate("/dashboard");
              }
            }}
            style={{
              background: "#171716",
              border: "1px solid #fbbf24",
              color: "#fbbf24",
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
              background: "#00000000",
            }}
          >
            Loading block timeline...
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
          <>
            <div
              style={{
                marginBottom: "20px",
                border: "1px solid #484226",
                borderRadius: "20px",
                background: "#111010",
                padding: "18px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "12px",
              }}
            >
              <div>
                <p style={{ color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Status</p>
                <p style={{ color: "#f8fafc", fontWeight: 700 }}>{block.status}</p>
              </div>

              <div>
                <p style={{ color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Assigned Engineer</p>
                <p style={{ color: "#f8fafc", fontWeight: 700 }}>
                  {block?.assignedEngineer?.name || "Unassigned"}
                </p>
              </div>

              <div>
                <p style={{ color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Complexity</p>
                <p style={{ color: "#f8fafc", fontWeight: 700 }}>{block.complexity}</p>
              </div>

              <div>
                <p style={{ color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Tech Node</p>
                <p style={{ color: "#f8fafc", fontWeight: 700 }}>{block.techNode || "-"}</p>
              </div>
            </div>

            <div
              style={{
                border: "1px solid #484626",
                borderRadius: "20px",
                background: "#0f0f0fb0",
                padding: "24px",
              }}
            >
              <h2 style={{ fontSize: "22px", marginBottom: "18px", color: "#f8fafc" }}>
                Timeline
              </h2>

              {timelineEvents.length === 0 ? (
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
                  {timelineEvents.map((event, index) => {
                    const userName = event?.user?.name || "System";
                    const isLast = index === timelineEvents.length - 1;

                    return (
                      <div key={event._id || `${event.createdAt}-${index}`} style={{ display: "flex", gap: "14px" }}>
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
                              background: "#fbbf24",
                              boxShadow: "0 0 0 4px rgba(246, 224, 59, 0.25)",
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
                                background: "rgba(184, 182, 148, 0.35)",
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
                            background: "rgba(19, 19, 18, 0.69)",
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
                              {(() => {
                                const colors = getActionColor(event.action);
                                return (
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
                                    {event.actionLabel}
                                  </span>
                                );
                              })()}

                              <span style={{ color: "#e2e8f0", fontWeight: 600 }}>{userName}</span>
                            </div>

                            <span style={{ color: "#94a3b8", fontSize: "12px" }}>
                              {formatDateTime(event.createdAt)}
                            </span>
                          </div>

                          <p style={{ color: "#cbd5e1", lineHeight: 1.65, fontSize: "14px" }}>
                            {normalizeTimelineText(event.details || "")}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BlockDetails;
