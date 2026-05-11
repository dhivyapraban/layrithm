import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const COLORS = [
  "#fbbf24",

  "#22c55e",

  "#f59e0b",

  "#8b5cf6",

  "#ef4444",

  "#14b8a6",
];

const StatusChart = ({
  statusCounts,
}) => {
  const data =
    Object.entries(
      statusCounts || {}
    ).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

  return (
    <div className="card">
      <h2>
        Workflow Status
      </h2>

      <PieChart
        width={400}
        height={300}
      >
        <Pie
          data={data}
          dataKey="value"
          outerRadius={
            100
          }
          label
        >
          {data.map(
            (
              entry,
              index
            ) => (
              <Cell
                key={index}
                fill={
                  COLORS[
                    index %
                      COLORS.length
                  ]
                }
              />
            )
          )}
        </Pie>

        <Tooltip />
      </PieChart>
    </div>
  );
};

export default StatusChart;