import API from "./axios";

export const getEngineers =
  async () => {
    const res =
      await API.get(
        "/users/engineers"
      );

    return res.data;
  };

export const getUserHistory =
  async (userId) => {
    const res =
      await API.get(
        `/users/${userId}/history`
      );

    return res.data;
  };