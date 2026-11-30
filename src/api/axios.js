
import axios from "axios";

const USER_API_BASE_URL = import.meta.env.PROD
  ? "/api"
  : (import.meta.env.VITE_USER_API || "http://localhost:8082/api")
      .replace(/\/+$/, "");

const api = axios.create({
  baseURL: USER_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Генерация Correlation ID.
 * Поддерживает HTTP-доступ по локальному IP.
 */
const createCorrelationId = () => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  if (
    typeof crypto !== "undefined" &&
    typeof crypto.getRandomValues === "function"
  ) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

api.interceptors.request.use(
  (config) => {
    config.headers = config.headers || {};

    if (!config.headers["X-Correlation-Id"]) {
      config.headers["X-Correlation-Id"] = createCorrelationId();
    }

    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
