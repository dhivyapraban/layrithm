import KanbanColumn from "./KanbanColumn";

const workflowStages = [
  {
    title: "Not Started",
    icon: "🕒",
    color: "#64748b",
  },

  {
    title: "In Progress",
    icon: "⚡",
    color: "#3b82f6",
  },

  {
    title: "DRC",
    icon: "🔍",
    color: "#2563eb",
  },

  {
    title: "LVS",
    icon: "🧠",
    color: "#8b5cf6",
  },

  {
    title: "Review",
    icon: "📋",
    color: "#f59e0b",
  },

  {
    title: "Completed",
    icon: "✅",
    color: "#22c55e",
  },
];

const KanbanBoard = ({
  blocks,
  refreshBlocks,
  isEngineer,
  isManager,
}) => {
  return (
    <div className="kanban-wrapper">
      <div className="kanban-board">
        {workflowStages.map((stage) => {
          const filteredBlocks =
            blocks.filter(
              (block) =>
                block.status ===
                stage.title
            );

          return (
            <div
              key={stage.title}
              className="kanban-column"
              style={{
                background:
                  "linear-gradient(180deg, #111827 0%, #0f172a 100%)",

                border:
                  "1px solid rgba(148,163,184,0.12)",

                borderRadius:
                  "22px",

                padding: "18px",

                display: "flex",

                flexDirection:
                  "column",

                gap: "18px",

                boxShadow:
                  "0 12px 32px rgba(0,0,0,0.28)",
              }}
            >
              {/* HEADER */}

              <div
                style={{
                  display: "flex",

                  justifyContent:
                    "space-between",

                  alignItems:
                    "center",

                  paddingBottom:
                    "14px",

                  borderBottom:
                    "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    display:
                      "flex",

                    alignItems:
                      "center",

                    gap: "12px",
                  }}
                >
                  {/* ICON */}

                  <div
                    style={{
                      width: "42px",

                      height: "42px",

                      borderRadius:
                        "14px",

                      background:
                        `${stage.color}20`,

                      border:
                        `1px solid ${stage.color}55`,

                      display:
                        "flex",

                      alignItems:
                        "center",

                      justifyContent:
                        "center",

                      fontSize:
                        "18px",
                    }}
                  >
                    {stage.icon}
                  </div>

                  {/* TITLE */}

                  <div>
                    <h3
                      style={{
                        fontSize:
                          "17px",

                        fontWeight:
                          "700",

                        color:
                          "#f8fafc",

                        margin: 0,
                      }}
                    >
                      {stage.title}
                    </h3>

                    <p
                      style={{
                        color:
                          "#94a3b8",

                        fontSize:
                          "12px",

                        marginTop:
                          "3px",
                      }}
                    >
                      {
                        filteredBlocks.length
                      }{" "}
                      block
                      {filteredBlocks.length !==
                      1
                        ? "s"
                        : ""}
                    </p>
                  </div>
                </div>

                {/* COUNT */}

                <div
                  style={{
                    minWidth:
                      "32px",

                    height:
                      "32px",

                    borderRadius:
                      "10px",

                    background:
                      stage.color,

                    color: "white",

                    display:
                      "flex",

                    alignItems:
                      "center",

                    justifyContent:
                      "center",

                    fontSize:
                      "13px",

                    fontWeight:
                      "700",
                  }}
                >
                  {
                    filteredBlocks.length
                  }
                </div>
              </div>

              {/* COLUMN CONTENT */}

              <KanbanColumn
                title={stage.title}
                blocks={
                  filteredBlocks
                }
                refreshBlocks={
                  refreshBlocks
                }
                isEngineer={
                  isEngineer
                }
                isManager={
                  isManager
                }
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;