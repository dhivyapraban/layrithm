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
          "linear-gradient(135deg, #050505, #0b0f14, #111827)",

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
            "linear-gradient(135deg, #0b0f14, #111827)",

          border:
            "1px solid rgba(245,158,11,0.12)",

          boxShadow:
            "0 30px 80px rgba(0,0,0,0.65)",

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
              "#050505",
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
                "linear-gradient(to bottom right, rgba(0,0,0,0.72), rgba(17,24,39,0.82))",

              boxShadow:
                "inset 0 0 120px rgba(245,158,11,0.05)",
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
                  "rgba(245,158,11,0.12)",

                border:
                  "1px solid rgba(245,158,11,0.25)",

                marginBottom:
                  "26px",

                backdropFilter:
                  "blur(10px)",
              }}
            >
              <img
  src="/logo.png"
  alt="LAYRITHM"
  style={{
    width: "28px",
    height: "28px",
    objectFit: "contain",
  }}
/>

              <span
                style={{
                  fontSize:
                    "14px",

                  fontWeight:
                    "600",

                  color:
                    "#fbbf24",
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

                letterSpacing:
                  "1px",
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
              "linear-gradient(180deg, #0b0f14, #111827)",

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
                "rgba(245,158,11,0.12)",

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
                "linear-gradient(135deg, #0b0f14, #111827)",

              border:
                "1px solid rgba(245,158,11,0.14)",

              borderRadius:
                "32px",

              padding:
                "56px 42px",

              backdropFilter:
                "blur(18px)",

              boxShadow:
                "0 0 30px rgba(245,158,11,0.08)",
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
              <img
  src="/logo.png"
  alt="LAYRITHM"
  style={{
    width: "140px",
    height: "140px",
    objectFit: "contain",
    marginBottom: "10px",
    filter:
      "drop-shadow(0 0 18px rgba(245,158,11,0.22))",
  }}
/>

              <h1
                style={{
                  fontSize:
                    "54px",

                  fontWeight:
                    "900",

                  lineHeight:
                    "1.05",

                  marginBottom:
                    "18px",

                  letterSpacing:
                    "1px",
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
                  "1px solid rgba(255,255,255,0.08)",

                borderRadius:
                  "20px",

                padding:
                  "20px",

                background:
                  "linear-gradient(135deg, #f59e0b, #fbbf24)",

                color:
                  "#111111",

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
                  "0 0 18px rgba(245,158,11,0.25)",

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