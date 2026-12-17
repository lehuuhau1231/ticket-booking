import axiosClient from "./axios";

export const userApi = {
  getUser: () => axiosClient.get("/user"),
};
