import KanbanColumn from "./KanbanColumn";

const statuses = [
  "Not Started",

  "In Progress",

  "DRC",

  "LVS",

  "Review",

  "Completed",
];

const KanbanBoard = ({
  blocks,
  refreshBlocks,
  isEngineer,
  isManager,
}) => {
  return (
    <div
      style={{
        display: "flex",

        gap: "20px",

        overflowX:
          "auto",

        marginTop: "20px",
      }}
    >
      {statuses.map(
        (status) => {
          const filtered =
            blocks.filter(
              (block) =>
                block.status ===
                status
            );

          return (
            <KanbanColumn
            isManager={isManager}
              key={status}
              title={
                status
              }
              blocks={
                filtered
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
          );
        }
      )}
    </div>
  );
};

export default KanbanBoard;