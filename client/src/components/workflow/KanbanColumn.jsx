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
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        minHeight: "120px",
      }}
    >
      {blocks.length > 0 ? (
        blocks.map((block) => (
          <WorkflowCard
            key={block._id}
            block={block}
            refreshBlocks={refreshBlocks}
            isEngineer={isEngineer}
            isManager={isManager}
          />
        ))
      ) : (
        <div
          style={{
            border:
              "1px dashed rgba(226, 219, 78, 0.7)",

            borderRadius: "18px",

            padding: "40px 20px",

            textAlign: "center",

            background:
              "rgba(0, 0, 0, 0.12)",

            color: "#64748b",

            minHeight: "180px",

            display: "flex",

            flexDirection: "column",

            justifyContent: "center",

            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: "36px",
              marginBottom: "12px",
            }}
          >
            📂
          </div>

          <p
            style={{
              color: "#94a3b8",
              fontWeight: "500",
              fontSize: "14px",
            }}
          >
            No blocks in {title}
          </p>
        </div>
      )}
    </div>
  );
};

export default KanbanColumn;