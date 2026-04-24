import API from "./axios";

export const getEngineers =
  async () => {
    const res =
      await API.get(
        "/users/engineers"
      );

    return res.data;
  };