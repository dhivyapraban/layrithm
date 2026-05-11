import {
  updateWorkflow,
} from "../../api/workflowApi";

import AssignEngineer from "../blocks/AssignEngineer";

import ApprovalPanel from "../approval/ApprovalPanel";

import toast from "react-hot-toast";

const nextStageMap = {
  "Not Started":
    "In Progress",

  "In Progress":
    "DRC",

  DRC: "LVS",

  LVS: "Review",

  Review:
    "Completed",
};

const getPriorityColor =
  (complexity) => {
    switch (
      complexity
    ) {
      case "Critical":
        return "#ef4444";

      case "Medium":
        return "#f59e0b";

      case "Simple":
        return "#22c55e";

      default:
        return "#b0b0b0";
    }
  };

const WorkflowCard = ({
  block,
  refreshBlocks,
  isEngineer,
  isManager,
}) => {
  const handleAdvance =
    async () => {
      try {
        const nextStage =
          nextStageMap[
            block.status
          ];

        if (!nextStage)
          return;

        await updateWorkflow(
          block._id,
          nextStage
        );

        toast.success(
          `Block moved to ${nextStage}`
        );

        refreshBlocks();
      } catch (error) {
        toast.error(
          error.response
            ?.data
            ?.message ||
            "Workflow update failed"
        );
      }
    };

  return (
    <div
      className="workflow-card"
      style={{
        position:
          "relative",

        overflow:
          "hidden",
      }}
    >
      {/* TOP PRIORITY BAR */}

      <div
        style={{
          position:
            "absolute",

          top: 0,

          left: 0,

          width: "100%",

          height: "5px",

          background:
            getPriorityColor(
              block.complexity
            ),
        }}
      />

      {/* HEADER */}

      <div
        style={{
          display: "flex",

          justifyContent:
            "space-between",

          alignItems:
            "flex-start",

          marginBottom:
            "14px",
        }}
      >
        <div>
          <h3
            style={{
              fontSize:
                "18px",

              fontWeight:
                "700",

              color:
                "#f8fafc",

              marginBottom:
                "6px",
            }}
          >
            {block.name}
          </h3>

          <p
            style={{
              fontSize:
                "13px",

              color:
                "#f5f5f5",
            }}
          >
            {
              block.type
            }
          </p>
        </div>

        <div
          style={{
            background:
              `${getPriorityColor(
                block.complexity
              )}20`,

            color:
              getPriorityColor(
                block.complexity
              ),

            padding:
              "6px 12px",

            borderRadius:
              "999px",

            fontSize:
              "11px",

            fontWeight:
              "700",

            border:
              `1px solid ${getPriorityColor(
                block.complexity
              )}40`,
          }}
        >
          {
            block.complexity
          }
        </div>
      </div>

      {/* PRIORITY ALERTS */}

      {(block.isOverdue ||
        block.complexity ===
          "Critical") && (
        <div
          style={{
            marginBottom:
              "16px",

            display:
              "flex",

            flexDirection:
              "column",

            gap: "10px",
          }}
        >
          {block.isOverdue && (
            <div
              style={{
                padding:
                  "10px 12px",

                borderRadius:
                  "14px",

                background:
                  "rgba(239,68,68,0.12)",

                border:
                  "1px solid rgba(239,68,68,0.25)",

                color:
                  "#fca5a5",

                fontSize:
                  "12px",

                fontWeight:
                  "700",
              }}
            >
              ⚠ Overdue Block —
              Immediate action
              required
            </div>
          )}

          {block.complexity ===
            "Critical" && (
            <div
              style={{
                padding:
                  "10px 12px",

                borderRadius:
                  "14px",

                background:
                  "rgba(245,158,11,0.12)",

                border:
                  "1px solid rgba(245,158,11,0.25)",

                color:
                  "#fbbf24",

                fontSize:
                  "12px",

                fontWeight:
                  "700",
              }}
            >
              🚨 Critical Priority
              Workflow Block
            </div>
          )}
        </div>
      )}

      {/* DESCRIPTION */}

      <p
        style={{
          color:
            "#f5f5f5",

          fontSize:
            "14px",

          lineHeight:
            "1.5",

          marginBottom:
            "16px",
        }}
      >
        {block.description ||
          "No description provided"}
      </p>

      {/* METADATA */}

      <div
        style={{
          display: "flex",

          flexDirection:
            "column",

          gap: "10px",

          marginBottom:
            "18px",
        }}
      >
        <div
          style={{
            display: "flex",

            justifyContent:
              "space-between",
          }}
        >
          <span
            style={{
              color:
                "#f5f5f5",
            }}
          >
            Effort
          </span>

          <span
            style={{
              fontWeight:
                "600",

              color:
                "#f8fafc",
            }}
          >
            {
              block.estimatedEffort
            }{" "}
            hrs
          </span>
        </div>

        <div
          style={{
            display: "flex",

            justifyContent:
              "space-between",
          }}
        >
          <span
            style={{
              color:
                "#f5f5f5",
            }}
          >
            Engineer
          </span>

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
        </div>

        <div
          style={{
            display: "flex",

            justifyContent:
              "space-between",
          }}
        >
          <span
            style={{
              color:
                "#f5f5f5",
            }}
          >
            Tech Node
          </span>

          <span
            style={{
              fontWeight:
                "600",

              color:
                "#e2e8f0",
            }}
          >
            {block.techNode ||
              "N/A"}
          </span>
        </div>
      </div>

      {/* MANAGER FEEDBACK */}

      {block.rejectionComment && (
        <div
          style={{
            marginTop:
              "14px",

            marginBottom:
              "16px",

            padding:
              "12px",

            borderRadius:
              "12px",

            background:
              "rgba(245,158,11,0.08)",

            border:
              "1px solid rgba(245,158,11,0.25)",
          }}
        >
          <p
            style={{
              fontSize:
                "12px",

              color:
                "#f59e0b",

              marginBottom:
                "6px",

              fontWeight:
                "700",
            }}
          >
            Manager Feedback
          </p>

          <p
            style={{
              fontSize:
                "13px",

              color:
                "#e2e8f0",

              lineHeight:
                "1.5",
            }}
          >
            {
              block.rejectionComment
            }
          </p>
        </div>
      )}

      {/* ASSIGN ENGINEER */}

      {isManager &&
        !block.assignedEngineer && (
          <div
            style={{
              marginTop:
                "14px",
            }}
          >
            <AssignEngineer
              blockId={
                block._id
              }
              refreshBlocks={
                refreshBlocks
              }
            />
          </div>
        )}

      {/* ENGINEER ACTION */}

      {isEngineer &&
        block.status !==
          "Completed" &&
        block.status !==
          "Review" && (
          <button
            onClick={
              handleAdvance
            }
            className="workflow-btn"
          >
            Move to{" "}
            {
              nextStageMap[
                block.status
              ]
            }
          </button>
        )}

      {/* APPROVAL PANEL */}

      {isManager &&
        block.status ===
          "Review" && (
          <div
            style={{
              marginTop:
                "18px",
            }}
          >
            <ApprovalPanel
              block={
                block
              }
              refreshBlocks={
                refreshBlocks
              }
            />
          </div>
        )}
    </div>
  );
};

export default WorkflowCard;