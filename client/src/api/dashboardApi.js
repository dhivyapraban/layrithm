import API from "./axios";

export const getManagerDashboard =
  async () => {
    const res =
      await API.get(
        "/dashboard/manager"
      );

    return res.data;
  };

export const getEngineerDashboard =
  async () => {
    const res =
      await API.get(
        "/dashboard/engineer"
      );

    return res.data;
  };