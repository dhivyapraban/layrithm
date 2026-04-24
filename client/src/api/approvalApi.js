import API from "./axios";

export const reviewBlock =
  async (
    blockId,
    action,
    comment
  ) => {
    const res =
      await API.post(
        `/approvals/${blockId}`,
        {
          action,
          comment,
        }
      );

    return res.data;
  };