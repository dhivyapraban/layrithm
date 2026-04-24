const getStatusColor = (
  status
) => {
  switch (status) {
    case "Completed":
      return "#22c55e";

    case "Review":
      return "#f59e0b";

    case "DRC":
      return "#3b82f6";

    case "LVS":
      return "#8b5cf6";

    default:
      return "#64748b";
  }
};

const BlockTable = ({
  blocks,
}) => {
  return (
    <div className="card">
      <table
        style={{
          width: "100%",

          borderCollapse:
            "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>

            <th>Status</th>

            <th>
              Complexity
            </th>

            <th>
              Effort
            </th>

            <th>
              Engineer
            </th>
          </tr>
        </thead>

        <tbody>
          {blocks.map(
            (block) => (
              <tr
                key={
                  block._id
                }
              >
                <td>
                  {
                    block.name
                  }
                </td>

                <td>
                  <span
                    style={{
                      background:
                        getStatusColor(
                          block.status
                        ),

                      padding:
                        "5px 10px",

                      borderRadius:
                        "20px",
                    }}
                  >
                    {
                      block.status
                    }
                  </span>
                </td>

                <td>
                  {
                    block.complexity
                  }
                </td>

                <td>
                  {
                    block.estimatedEffort
                  }
                </td>

                <td>
                  {block
                    .assignedEngineer
                    ?.name ||
                    "Unassigned"}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BlockTable;