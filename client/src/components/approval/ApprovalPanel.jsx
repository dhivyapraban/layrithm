import {
  useState,
} from "react";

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

        alert(
          `Block ${action}d`
        );

        refreshBlocks();
      } catch (error) {
        alert(
          error.response.data
            .message
        );
      }
    };

  return (
    <div
      style={{
        marginTop:
          "10px",
      }}
    >
      <textarea
        placeholder="Comment"
        value={comment}
        onChange={(e) =>
          setComment(
            e.target.value
          )
        }
      />

      <div>
        <button
          onClick={() =>
            handleAction(
              "approve"
            )
          }
        >
          Approve
        </button>

        <button
          onClick={() =>
            handleAction(
              "reject"
            )
          }
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default ApprovalPanel;