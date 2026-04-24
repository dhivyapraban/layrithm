import API from "./axios";

export const updateWorkflow =
  async (
    blockId,
    newStatus
  ) => {
    const res =
      await API.put(
        `/workflow/${blockId}`,
        {
          newStatus,
        }
      );

    return res.data;
  };