const isProduction = import.meta.env.PROD;

const trimTrailingSlashes = (value) =>
    String(value || "").replace(/\/+$/, "");

export const USER_SERVICE_ORIGIN = isProduction
    ? ""
    : "http://localhost:8082";

export const USER_API_BASE = isProduction
    ? "/api"
    : trimTrailingSlashes(
        import.meta.env.VITE_USER_API || "http://localhost:8082/api"
    );

export const AUTH_API_BASE = isProduction
    ? "/api/auth"
    : "http://localhost:8081/api/auth";

export const AUTH_API_ROOT = isProduction
    ? "/api"
    : "http://localhost:8081/api";

export const EQUIPMENT_API_BASE = isProduction
    ? "/api/equipment"
    : "http://localhost:8083/api/equipment";

export const REQUEST_API_BASE = isProduction
    ? "/api"
    : trimTrailingSlashes(
        import.meta.env.VITE_REQUEST_API_URL ||
        import.meta.env.VITE_REQUEST_API ||
        "http://localhost:8084/api"
    );