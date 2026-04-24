const StatCard = ({
  title,
  value,
}) => {
  return (
    <div
      className="card"
      style={{
        minWidth: "220px",

        borderLeft:
          "5px solid #3b82f6",
      }}
    >
      <h3
        style={{
          color:
            "#94a3b8",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          marginTop:
            "10px",

          fontSize:
            "32px",
        }}
      >
        {value}
      </h1>
    </div>
  );
};

export default StatCard;