const Login = () => {
  const handleLogin = () => {
    window.location.href =
      "http://localhost:5000/api/auth/google";
  };

  return (
    <div
      style={{
        height: "100vh",

        display: "flex",

        justifyContent:
          "center",

        alignItems:
          "center",

        background:
          "#020617",

        color: "white",
      }}
    >
      <div
        className="card"
        style={{
          width: "400px",

          textAlign:
            "center",
        }}
      >
        <h1>
          ⚡ EPIC
          Workflow
        </h1>

        <p
          style={{
            marginTop:
              "10px",

            color:
              "#94a3b8",
          }}
        >
          Analog Layout
          Workflow
          Automation
          System
        </p>

        <button
          onClick={
            handleLogin
          }
          style={{
            marginTop:
              "30px",

            width: "100%",
          }}
        >
          Continue with
          Google
        </button>
      </div>
    </div>
  );
};

export default Login;