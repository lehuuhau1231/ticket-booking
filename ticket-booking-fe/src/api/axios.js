import axios from "axios";

const BASE_URL =
  process.env.REACT_APP_BASE_URL || "http://localhost:8080/ticket-booking/api";

const axiosClient = axios.create({
  baseURL: BASE_URL,
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error?.response?.data || error),
);

export default axiosClient;
