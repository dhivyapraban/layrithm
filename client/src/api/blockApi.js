import API from "./axios";

export const createBlock =
  async (data) => {
    const res =
      await API.post(
        "/blocks",
        data
      );

    return res.data;
  };

export const getBlocks =
  async () => {
    const res =
      await API.get(
        "/blocks"
      );

    return res.data;
  };