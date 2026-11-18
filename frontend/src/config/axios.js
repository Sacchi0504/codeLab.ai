import axios from "axios";
import { auth } from "./firebase";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000"
});

// Attach authoritative Firebase ID Token to every outgoing request
axiosInstance.interceptors.request.use(async (config) => {
  try {
    const currentUser = auth.currentUser;
    if (currentUser) {
      const token = await currentUser.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      const cachedToken = localStorage.getItem('token');
      if (cachedToken) {
        config.headers.Authorization = `Bearer ${cachedToken}`;
      }
    }
  } catch (err) {
    console.warn('[Axios Interceptor] Could not fetch ID token:', err);
  }
  return config;
});

export default axiosInstance;
