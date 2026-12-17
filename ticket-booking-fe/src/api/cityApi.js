import axiosClient from "./axios";

export const cityApi = {
  getCities: () => axiosClient.get("/cities"),
};
