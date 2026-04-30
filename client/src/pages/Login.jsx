const Login = () => {
  const handleLogin = () => {
    window.location.href =
      "http://localhost:5000/api/auth/google";
  };

  return (
    <div
      style={{
        width: "100vw",

        height: "100vh",

        overflow: "hidden",

        background:
          "radial-gradient(circle at top left, #0f1b3d 0%, #020617 45%, #01030b 100%)",

        display: "flex",

        justifyContent:
          "center",

        alignItems:
          "center",

        padding: "32px",

        fontFamily:
          "'Inter', sans-serif",

        color: "white",
      }}
    >
      {/* MAIN CONTAINER */}

      <div
        style={{
          width: "100%",

          maxWidth:
            "1600px",

          height: "92vh",

          display: "flex",

          borderRadius:
            "36px",

          overflow:
            "hidden",

          background:
            "rgba(8,15,35,0.92)",

          border:
            "1px solid rgba(148,163,184,0.12)",

          boxShadow:
            "0 30px 80px rgba(0,0,0,0.55)",

          backdropFilter:
            "blur(18px)",
        }}
      >
        {/* LEFT IMAGE SECTION */}

        <div
          style={{
            flex: 1.45,

            position:
              "relative",

            overflow:
              "hidden",

            background:
              "#050b18",
          }}
        >
          {/* IMAGE */}

          <img
            src="/workflow-login.png"
            alt="Analog Layout Workflow"

            style={{
              width: "100%",

              height: "100%",

              objectFit:
                "cover",

              objectPosition:
                "center",

              display:
                "block",
            }}
          />

          {/* OVERLAY */}

          <div
            style={{
              position:
                "absolute",

              inset: 0,

              background:
                "linear-gradient(to top, rgba(2,6,23,0.92), rgba(2,6,23,0.2))",
            }}
          />

          {/* TEXT OVER IMAGE */}

          <div
            style={{
              position:
                "absolute",

              bottom: "60px",

              left: "60px",

              right: "60px",

              zIndex: 2,
            }}
          >
            <div
              style={{
                display:
                  "inline-flex",

                alignItems:
                  "center",

                gap: "10px",

                padding:
                  "10px 18px",

                borderRadius:
                  "999px",

                background:
                  "rgba(37,99,235,0.18)",

                border:
                  "1px solid rgba(59,130,246,0.3)",

                marginBottom:
                  "26px",

                backdropFilter:
                  "blur(10px)",
              }}
            >
              <span>⚡</span>

              <span
                style={{
                  fontSize:
                    "14px",

                  fontWeight:
                    "600",

                  color:
                    "#dbeafe",
                }}
              >
                Semiconductor Workflow Intelligence
              </span>
            </div>

            <h1
              style={{
                fontSize:
                  "clamp(48px, 5vw, 82px)",

                fontWeight:
                  "900",

                lineHeight:
                  "1.02",

                marginBottom:
                  "24px",

                maxWidth:
                  "800px",
              }}
            >
              Analog Layout
              Workflow
              Intelligence
            </h1>

            <p
              style={{
                color:
                  "#cbd5e1",

                fontSize:
                  "20px",

                lineHeight:
                  "1.9",

                maxWidth:
                  "760px",
              }}
            >
              Intelligent orchestration platform
              for semiconductor engineering
              teams — automate assignments,
              verification stages, approvals,
              and real-time workflow tracking.
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}

        <div
          style={{
            width: "520px",

            minWidth:
              "520px",

            background:
              "linear-gradient(180deg, rgba(10,15,30,0.98), rgba(6,10,20,0.98))",

            display: "flex",

            justifyContent:
              "center",

            alignItems:
              "center",

            padding: "48px",

            position:
              "relative",
          }}
        >
          {/* GLOW */}

          <div
            style={{
              position:
                "absolute",

              width: "300px",

              height: "300px",

              borderRadius:
                "50%",

              background:
                "rgba(37,99,235,0.15)",

              filter:
                "blur(100px)",

              top: "-100px",

              right: "-100px",
            }}
          />

          {/* LOGIN CARD */}

          <div
            style={{
              position:
                "relative",

              zIndex: 2,

              width: "100%",

              background:
                "rgba(15,23,42,0.82)",

              border:
                "1px solid rgba(148,163,184,0.12)",

              borderRadius:
                "32px",

              padding:
                "56px 42px",

              backdropFilter:
                "blur(18px)",

              boxShadow:
                "0 20px 60px rgba(0,0,0,0.4)",
            }}
          >
            {/* LOGO */}

            <div
              style={{
                textAlign:
                  "center",

                marginBottom:
                  "42px",
              }}
            >
              <div
                style={{
                  fontSize:
                    "68px",

                  marginBottom:
                    "18px",
                }}
              >
                ⚡
              </div>

              <h1
                style={{
                  fontSize:
                    "54px",

                  fontWeight:
                    "850",

                  lineHeight:
                    "1.05",

                  marginBottom:
                    "18px",
                }}
              >
                LAYRITHM
              </h1>

              <p
                style={{
                  color:
                    "#94a3b8",

                  fontSize:
                    "17px",

                  lineHeight:
                    "1.8",
                }}
              >
                Secure access to the Analog
                Layout Workflow Intelligence
                Platform
              </p>
            </div>

            {/* BUTTON */}

            <button
              onClick={
                handleLogin
              }
              style={{
                width: "100%",

                border:
                  "none",

                borderRadius:
                  "20px",

                padding:
                  "20px",

                background:
                  "linear-gradient(135deg, #2563eb, #3b82f6)",

                color:
                  "white",

                fontSize:
                  "20px",

                fontWeight:
                  "700",

                cursor:
                  "pointer",

                display:
                  "flex",

                alignItems:
                  "center",

                justifyContent:
                  "center",

                gap: "14px",

                boxShadow:
                  "0 18px 40px rgba(37,99,235,0.35)",

                transition:
                  "0.25s ease",
              }}
            >
              <span
                style={{
                  fontSize:
                    "22px",
                }}
              >
                🔐
              </span>

              Continue with Google
            </button>

            {/* FOOTER */}

            <div
              style={{
                marginTop:
                  "30px",

                textAlign:
                  "center",

                color:
                  "#64748b",

                fontSize:
                  "14px",

                lineHeight:
                  "1.7",
              }}
            >
              Enterprise-grade semiconductor
              workflow orchestration system
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;