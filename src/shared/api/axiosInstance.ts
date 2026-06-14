import axios from "axios";

import { ACCESS_TOKEN, BASE_API_URL } from "@/model/consts/common";
import {
  startRequestLoading,
  stopRequestLoading,
} from "@/shared/lib/request-loading";

const apiInstance = axios.create({
  baseURL: `${BASE_API_URL}/api`,
  // withCredentials: true,
});

apiInstance.interceptors.request.use(
  (config) => {
    startRequestLoading();
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    stopRequestLoading();
    return Promise.reject(error);
  },
);

apiInstance.interceptors.response.use(
  (response) => {
    stopRequestLoading();
    return response;
  },
  (error) => {
    stopRequestLoading();
    return Promise.reject(error);
  },
);

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     if (error.response.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       try {
//         const response = await axios.post(`${BASE_API_URL}/auth/refresh`);
//         const { accessToken } = response.data;

//         localStorage.setItem(ACCESS_TOKEN, accessToken);

//         api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
//         return api(originalRequest);
//       } catch (refreshError) {
//         console.error("Token refresh failed:", refreshError);
//         localStorage.removeItem(ACCESS_TOKEN);
//         window.location.href = "/login";
//         return Promise.reject(refreshError);
//       }
//     }
//     return Promise.reject(error);
//   },
// );
export default apiInstance;
