import {
  useEffect,
  useState,
} from "react";

import {
  getActivities,
} from "../../api/activityApi";

import socket from "../../socket";

const ActivityPanel =
  () => {
    const [
      activities,
      setActivities,
    ] = useState([]);

    useEffect(() => {
      fetchActivities();
    }, []);

    useEffect(() => {
      const handleActivityUpdate = () => {
        fetchActivities();
      };

      socket.on(
        "activityUpdated",
        handleActivityUpdate
      );

      return () => {
        socket.off(
          "activityUpdated",
          handleActivityUpdate
        );
      };
    }, []);

    const fetchActivities =
      async () => {
        try {
          const data =
            await getActivities();

          setActivities(data);
        } catch (error) {
          console.log(error);
        }
      };

    const getActivityType =
      (details) => {
        const text =
          details.toLowerCase();

        if (
          text.includes(
            "assigned"
          )
        ) {
          return {
            label:
              "ASSIGNMENT",

            color:
              "#fbbf24",

            glow:
              "rgba(251,191,36,0.45)",
          };
        }

        if (
          text.includes(
            "rejected"
          )
        ) {
          return {
            label:
              "REJECTION",

            color:
              "#ef4444",

            glow:
              "rgba(239,68,68,0.45)",
          };
        }

        if (
          text.includes(
            "approved"
          )
        ) {
          return {
            label:
              "APPROVAL",

            color:
              "#22c55e",

            glow:
              "rgba(34,197,94,0.45)",
          };
        }

        if (
          text.includes(
            "moved"
          )
        ) {
          return {
            label:
              "WORKFLOW",

            color:
              "#a855f7",

            glow:
              "rgba(168,85,247,0.45)",
          };
        }

        return {
          label:
            "SYSTEM",

          color:
            "#f59e0b",

          glow:
            "rgba(245,158,11,0.45)",
        };
      };

    return (
      <div
        style={{
          marginTop:
            "10px",
        }}
      >
<h2
  style={{
    marginBottom:
      "24px",

    fontSize:
      "22px",

    fontWeight:
      "700",

    color:
      "#ffffff",
  }}
>
  Recent Activity
</h2>

<div
  style={{
    display: "flex",

    flexDirection:
      "column",

    gap: "22px",

    position:
      "relative",

    maxHeight:
      "580px",

    overflowY:
      "auto",

    paddingRight:
      "10px",

    scrollbarWidth:
      "thin",

    scrollbarColor:
      "#2c2f32 transparent",
  }}
>
          {activities.map(
            (
              activity,
              index
            ) => {
              const type =
                getActivityType(
                  activity.details
                );

              return (
                <div
                  key={
                    activity._id
                  }
                  style={{
                    display:
                      "flex",

                    gap: "18px",

                    alignItems:
                      "flex-start",

                    position:
                      "relative",
                  }}
                >
                  {/* TIMELINE */}

                  <div
                    style={{
                      display:
                        "flex",

                      flexDirection:
                        "column",

                      alignItems:
                        "center",

                      minWidth:
                        "26px",

                      marginTop:
                        "4px",
                    }}
                  >
                    {/* GLOW DOT */}

                    <div
                      style={{
                        width:
                          "14px",

                        height:
                          "14px",

                        borderRadius:
                          "50%",

                        background:
                          type.color,

                        boxShadow:
                          "0 0 14px rgba(255,255,255,0.16)",

                        zIndex: 2,
                      }}
                    />

                    {/* CONNECTOR */}

                    {index !==
                      activities.length -
                        1 && (
                      <div
                        style={{
                          width:
                            "2px",

                          flex: 1,

                          minHeight:
                            "80px",

                          background:
                            "rgba(255, 255, 255, 0)",

                          marginTop:
                            "6px",
                        }}
                      />
                    )}
                  </div>

                  {/* ACTIVITY CARD */}

                  <div
                    style={{
                      flex: 1,

                      background:
                        "linear-gradient(145deg, rgba(20, 21, 21, 0.92), rgba(26, 27, 28, 0.92))",

                      border:
                        "1px solid rgba(148, 163, 184, 0)",

                      borderRadius:
                        "20px",

                      padding:
                        "20px",

                      transition:
                        "all 0.25s ease",

                      backdropFilter:
                        "blur(10px)",

                      boxShadow:
                        "0 10px 30px rgba(0,0,0,0.25)",
                    }}

                    onMouseEnter={(
                      e
                    ) => {
                      e.currentTarget.style.transform =
                        "translateY(-4px)";

                      e.currentTarget.style.border =
                        "1px solid rgba(225, 222, 212, 0.59)";

                      e.currentTarget.style.boxShadow =
                        "0 20px 40px rgba(0,0,0,0.35)";
                    }}

                    onMouseLeave={(
                      e
                    ) => {
                      e.currentTarget.style.transform =
                        "translateY(0px)";

                      e.currentTarget.style.border =
                        "1px solid rgba(148,163,184,0.12)";

                      e.currentTarget.style.boxShadow =
                        "0 10px 30px rgba(0,0,0,0.25)";
                    }}
                  >
                    {/* TOP */}

                    <div
                      style={{
                        display:
                          "flex",

                        justifyContent:
                          "space-between",

                        alignItems:
                          "center",

                        flexWrap:
                          "wrap",

                        gap: "12px",

                        marginBottom:
                          "14px",
                      }}
                    >
                      {/* BADGE */}

                      <div
                        style={{
                          padding:
                            "7px 14px",

                          borderRadius:
                            "999px",

                          background: `${type.color}20`,

                          border: `1px solid ${type.color}40`,

                          color:
                            type.color,

                          fontSize:
                            "12px",

                          fontWeight:
                            "800",

                          letterSpacing:
                            "0.6px",
                        }}
                      >
                        {
                          type.label
                        }
                      </div>

                      {/* TIME */}

                      <div
                        style={{
                          color:
                            "#b0b0b0",

                          fontSize:
                            "13px",

                          fontWeight:
                            "500",
                        }}
                      >
                        {new Date(
                          activity.createdAt
                        ).toLocaleString()}
                      </div>
                    </div>

                    {/* CONTENT */}

                    <p
                      style={{
                        color:
                          "#f8fafc",

                        fontSize:
                          "16px",

                        lineHeight:
                          "1.7",

                        margin: 0,

                        fontWeight:
                          "500",
                      }}
                    >
                      {
                        activity.details
                      }
                    </p>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    );
  };

export default
  ActivityPanel;