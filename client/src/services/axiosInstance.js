import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api/auth", // dikkat: /api/auth
  withCredentials: true, // cookie gönderimi
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Yetkisiz erişim — kullanıcı oturumu sona ermiş olabilir.");
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
