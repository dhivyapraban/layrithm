import {
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  reviewBlock,
} from "../../api/approvalApi";

const ApprovalPanel = ({
  block,
  refreshBlocks,
}) => {
  const [comment,
    setComment] =
    useState("");

  const handleAction =
    async (
      action
    ) => {
      try {
        await reviewBlock(
          block._id,
          action,
          comment
        );

        if (
          action ===
          "approve"
        ) {
          toast.success(
            "Block approved"
          );
        } else {
          toast.error(
            "Block rejected"
          );
        }

        setComment("");

        refreshBlocks();
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
            "Action failed"
        );
      }
    };

  return (
    <div
      style={{
        marginTop:
          "10px",

        display:
          "flex",

        flexDirection:
          "column",

        gap: "14px",
      }}
    >
      {/* COMMENT BOX */}

      <textarea
        placeholder="Add review comment for engineer..."
        value={comment}
        onChange={(e) =>
          setComment(
            e.target.value
          )
        }
        style={{
          minHeight:
            "90px",

          resize:
            "vertical",

          background:
            "#0f172a",

          border:
            "1px solid #334155",

          borderRadius:
            "14px",

          padding:
            "14px",

          color:
            "#f8fafc",

          fontSize:
            "14px",

          outline:
            "none",

          transition:
            "0.2s ease",
        }}
      />

      {/* ACTION BUTTONS */}

      <div
        style={{
          display:
            "flex",

          gap: "12px",

          width: "100%",
        }}
      >
        <button
          onClick={() =>
            handleAction(
              "approve"
            )
          }
          style={{
            flex: 1,

            background:
              "linear-gradient(135deg, #22c55e, #16a34a)",

            color:
              "white",

            border:
              "none",

            padding:
              "12px 16px",

            borderRadius:
              "12px",

            fontWeight:
              "700",

            fontSize:
              "14px",

            cursor:
              "pointer",

            transition:
              "0.2s ease",
          }}
        >
          Approve
        </button>

        <button
          onClick={() =>
            handleAction(
              "reject"
            )
          }
          style={{
            flex: 1,

            background:
              "linear-gradient(135deg, #ef4444, #dc2626)",

            color:
              "white",

            border:
              "none",

            padding:
              "12px 16px",

            borderRadius:
              "12px",

            fontWeight:
              "700",

            fontSize:
              "14px",

            cursor:
              "pointer",

            transition:
              "0.2s ease",
          }}
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default ApprovalPanel;