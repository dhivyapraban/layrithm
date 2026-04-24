import {
  updateWorkflow,
} from "../../api/workflowApi";

import AssignEngineer from "../blocks/AssignEngineer";

import ApprovalPanel from "../approval/ApprovalPanel";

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

        refreshBlocks();
      } catch (error) {
        alert(
          error.response.data
            .message
        );
      }
    };

  return (
    <div
      className="card"
      style={{
        marginBottom:
          "15px",
      }}
    >
      <h3>
        {block.name}
      </h3>

      <p>
        {
          block.type
        }
      </p>

      <p>
        Complexity:{" "}
        {
          block.complexity
        }
      </p>

      <p>
        Effort:{" "}
        {
          block.estimatedEffort
        }
      </p>

      <p>
        Engineer:
        {" "}
        {block
          .assignedEngineer
          ?.name ||
          "Unassigned"}
      </p>

      {isManager &&
        !block.assignedEngineer && (
          <AssignEngineer
            blockId={
              block._id
            }
            refreshBlocks={
              refreshBlocks
            }
          />
        )}

      {isEngineer &&
        block.status !==
          "Completed" && (
          <button
            onClick={
              handleAdvance
            }
            style={{
              marginTop:
                "10px",
            }}
          >
            Move Forward
          </button>
        )}

      {isManager &&
        block.status ===
          "Review" && (
          <ApprovalPanel
            block={
              block
            }
            refreshBlocks={
              refreshBlocks
            }
          />
        )}
    </div>
  );
};

export default WorkflowCard;