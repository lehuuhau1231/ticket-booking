import axiosClient from "./axios";

export const categoryApi = {
  getCategories: () => axiosClient.get("/categories"),
};
