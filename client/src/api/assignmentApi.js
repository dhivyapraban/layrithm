import API from "./axios";

export const assignEngineer =
  async (
    blockId,
    engineerId
  ) => {
    const res =
      await API.post(
        "/assignments",
        {
          blockId,
          engineerId,
        }
      );

    return res.data;
  };