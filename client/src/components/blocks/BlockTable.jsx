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
                Tech Node
              </th>
            </tr>
          </thead>

          <tbody>
            {blocks.length >
            0 ? (
              blocks.map(
                (block) => (
                  <tr
                    key={
                      block._id
                    }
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

                          gap: "6px",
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

                        <span
                          style={{
                            color:
                              "#94a3b8",

                            fontSize:
                              "13px",

                            lineHeight:
                              "1.5",
                          }}
                        >
                          {block.description ||
                            "No description available"}
                        </span>

                        <span
                          style={{
                            color:
                              "#64748b",

                            fontSize:
                              "12px",
                          }}
                        >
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
                              "#64748b",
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

                    {/* TECH NODE */}

                    <td>
                      <span
                        style={{
                          padding:
                            "8px 12px",

                          borderRadius:
                            "10px",

                          background:
                            "rgba(59,130,246,0.12)",

                          color:
                            "#60a5fa",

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
                )
              )
            ) : (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    textAlign:
                      "center",

                    padding:
                      "60px 20px",

                    color:
                      "#94a3b8",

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