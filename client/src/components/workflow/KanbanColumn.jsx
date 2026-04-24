import WorkflowCard from "./WorkflowCard";

const KanbanColumn = ({
  title,
  blocks,
  refreshBlocks,
  isEngineer,
  isManager,
}) => {
  return (
    <div
      style={{
        background:
          "#1e293b",

        padding: "15px",

        borderRadius:
          "12px",

        minWidth: "300px",

        minHeight:
          "500px",

        border:
          "1px solid #334155",
      }}
    >
      <h3
        style={{
          marginBottom:
            "20px",
        }}
      >
        {title}
      </h3>

      {blocks.map(
        (block) => (
          <WorkflowCard
            key={
              block._id
            }
            block={
              block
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
        )
      )}
    </div>
  );
};

export default KanbanColumn;