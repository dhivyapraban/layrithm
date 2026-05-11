import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

const getStatusClass = (
  status
) => {
  switch (status) {
    case "Completed":
      return "status-completed";

    case "Review":
      return "status-review";

    case "DRC":
      return "status-drc";

    case "LVS":
      return "status-lvs";

    case "In Progress":
      return "status-progress";

    default:
      return "status-default";
  }
};

const getComplexityClass =
  (complexity) => {
    switch (
      complexity
    ) {
      case "Critical":
        return "complexity-critical";

      case "Medium":
        return "complexity-medium";

      case "Simple":
        return "complexity-simple";

      default:
        return "";
    }
  };

const BlockTable = ({
  blocks,
}) => {
  const navigate =
    useNavigate();

  const { user } =
    useContext(AuthContext);

  const canViewBlock =
    () => user?.role === "manager";

  return (
    <div className="table-container">
      <div className="table-responsive">
        <table className="modern-table">
          <thead>
            <tr>
              <th>
                Block
              </th>

              <th>
                Workflow
                Status
              </th>

              <th>
                Complexity
              </th>

              <th>
                Effort
              </th>

              <th>
                Engineer
              </th>

              <th>
                Deadline
              </th>

              <th>
                Tech Node
              </th>
            </tr>
          </thead>

          <tbody>
            {blocks.length >
            0 ? (
              blocks.map(
                (block) => {
                  const isCritical =
                    block.complexity ===
                    "Critical";

                  const isOverdue =
                    block.isOverdue;

                  return (
                    <tr
                      key={
                        block._id
                      }

                      onClick={() => {
                        if (canViewBlock()) {
                          navigate(
                            `/blocks/${block._id}`
                          );
                        }
                      }}

                      style={{
                        background:
                          isOverdue
                            ? "rgba(239,68,68,0.05)"
                            : isCritical
                            ? "rgba(220,38,38,0.04)"
                            : "transparent",

                        borderLeft:
                          isOverdue
                            ? "4px solid #ef4444"
                            : isCritical
                            ? "4px solid #dc2626"
                            : "4px solid transparent",

                        transition:
                          "all 0.25s ease",

                        cursor:
                          canViewBlock(
                          )
                            ? "pointer"
                            : "default",

                        opacity:
                          canViewBlock(
                          )
                            ? 1
                            : 1,
                      }}
                    >
                      {/* BLOCK INFO */}

                      <td
                        style={{
                          minWidth:
                            "280px",
                        }}
                      >
                        <div
                          style={{
                            display:
                              "flex",

                            flexDirection:
                              "column",

                            gap: "8px",
                          }}
                        >
                          {/* TITLE */}

                          <div
                            style={{
                              display:
                                "flex",

                              alignItems:
                                "center",

                              gap: "10px",

                              flexWrap:
                                "wrap",
                            }}
                          >
                            <span
                              style={{
                                fontWeight:
                                  "700",

                                fontSize:
                                  "15px",

                                color:
                                  "#f8fafc",
                              }}
                            >
                              {
                                block.name
                              }
                            </span>

                            {/* ALERT BADGES */}

                            {isOverdue && (
                              <span
                                style={{
                                  padding:
                                    "4px 10px",

                                  borderRadius:
                                    "999px",

                                  background:
                                    "rgba(239,68,68,0.18)",

                                  border:
                                    "1px solid rgba(239,68,68,0.35)",

                                  color:
                                    "#f87171",

                                  fontSize:
                                    "11px",

                                  fontWeight:
                                    "800",

                                  letterSpacing:
                                    "0.5px",
                                }}
                              >
                                OVERDUE
                              </span>
                            )}

                            {isCritical && (
                              <span
                                style={{
                                  padding:
                                    "4px 10px",

                                  borderRadius:
                                    "999px",

                                  background:
                                    "rgba(220,38,38,0.18)",

                                  border:
                                    "1px solid rgba(220,38,38,0.35)",

                                  color:
                                    "#fca5a5",

                                  fontSize:
                                    "11px",

                                  fontWeight:
                                    "800",

                                  letterSpacing:
                                    "0.5px",
                                }}
                              >
                                HIGH PRIORITY
                              </span>
                            )}
                          </div>

                          {/* DESCRIPTION */}

                          <span
                            style={{
                              color:
                                "#f5f5f5",

                              fontSize:
                                "13px",

                              lineHeight:
                                "1.5",
                            }}
                          >
                            {block.description ||
                              "No description available"}
                          </span>

                          {/* TYPE */}

                          <span
                            style={{
                              color:
                                "#b0b0b0",

                              fontSize:
                                "12px",

                              display:
                                "inline-flex",

                              alignItems:
                                "center",

                              gap: "6px",
                            }}
                          >
                            {canViewBlock(
                              block
                            )
                              ? "View details"
                              : "Restricted"}
                            {" • "}
                            {
                              block.type
                            }
                          </span>
                        </div>
                      </td>

                      {/* STATUS */}

                      <td>
                        <span
                          className={`status-badge ${getStatusClass(
                            block.status
                          )}`}
                        >
                          {
                            block.status
                          }
                        </span>
                      </td>

                      {/* COMPLEXITY */}

                      <td>
                        <span
                          className={`complexity-badge ${getComplexityClass(
                            block.complexity
                          )}`}
                        >
                          {
                            block.complexity
                          }
                        </span>
                      </td>

                      {/* EFFORT */}

                      <td>
                        <div
                          style={{
                            display:
                              "flex",

                            flexDirection:
                              "column",

                            gap: "4px",
                          }}
                        >
                          <span
                            style={{
                              fontWeight:
                                "700",

                              color:
                                "#f8fafc",
                            }}
                          >
                            {
                              block.estimatedEffort
                            }{" "}
                            hrs
                          </span>

                          <span
                            style={{
                              fontSize:
                                "12px",
                              color:
                                "#b0b0b0",
                            }}
                          >
                            Estimated
                            workload
                          </span>
                        </div>
                      </td>

                      {/* ENGINEER */}

                      <td>
                        <div
                          style={{
                            display:
                              "flex",

                            flexDirection:
                              "column",

                            gap: "4px",
                          }}
                        >
                          <span
                            style={{
                              fontWeight:
                                "600",

                              color:
                                "#e2e8f0",
                            }}
                          >
                            {block
                              .assignedEngineer
                              ?.name ||
                              "Unassigned"}
                          </span>

                          <span
                            style={{
                              fontSize:
                                "12px",

                              color:
                                block.assignedEngineer
                                  ? "#22c55e"
                                  : "#ef4444",
                            }}
                          >
                            {block.assignedEngineer
                              ? "Assigned"
                              : "Pending Assignment"}
                          </span>
                        </div>
                      </td>

                      {/* DEADLINE */}

                      <td>
                        <div
                          style={{
                            display:
                              "flex",

                            flexDirection:
                              "column",

                            gap: "6px",
                          }}
                        >
                          <span
                            style={{
                              color:
                                isOverdue
                                  ? "#f87171"
                                  : "#f5f5f5",

                              fontWeight:
                                "600",

                              fontSize:
                                "13px",
                            }}
                          >
                            {block.deadline
                              ? new Date(
                                  block.deadline
                                ).toLocaleDateString()
                              : "N/A"}
                          </span>

                          <span
                            style={{
                              fontSize:
                                "11px",

                              color:
                                isOverdue
                                  ? "#ef4444"
                                  : "#b0b0b0",

                              fontWeight:
                                isOverdue
                                  ? "700"
                                  : "500",
                            }}
                          >
                            {isOverdue
                              ? "Deadline Exceeded"
                              : "On Schedule"}
                          </span>
                        </div>
                      </td>

                      {/* TECH NODE */}

                      <td>
                        <span
                          style={{
                            padding:
                              "8px 12px",

                            borderRadius:
                              "10px",

                            background:
                              "rgba(251,191,36,0.12)",

                            color:
                              "#fbbf24",

                            fontSize:
                              "13px",

                            fontWeight:
                              "600",
                          }}
                        >
                          {block.techNode ||
                            "N/A"}
                        </span>
                      </td>
                    </tr>
                  );
                }
              )
            ) : (
              <tr>
                <td
                  colSpan="7"
                  style={{
                    textAlign:
                      "center",

                    padding:
                      "60px 20px",

                    color:
                      "#f5f5f5",

                    fontSize:
                      "15px",
                  }}
                >
                  No workflow
                  blocks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BlockTable;