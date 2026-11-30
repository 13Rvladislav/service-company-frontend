const isProduction = import.meta.env.PROD;

const LOCAL_API = {
  auth: "http://localhost:8081/api",
  user: "http://localhost:8082/api",
  equipment: "http://localhost:8083/api",
  request: "http://localhost:8084/api",
};

const PRODUCTION_API = {
  auth: "/api",
  user: "/api",
  equipment: "/api",
  request: "/api",
};

const API = isProduction ? PRODUCTION_API : LOCAL_API;

export const AUTH_API = API.auth;
export const USER_API = API.user;
export const EQUIPMENT_API = API.equipment;
export const REQUEST_API = API.request;

export const AUTH_API_URL = `${AUTH_API}/auth`;
export const ADMIN_API_URL = `${AUTH_API}/admin`;
export const PROFILE_API_URL = `${USER_API}/profile`;
export const MASTER_API_URL = `${USER_API}/masters`;
export const SPECIALIZATION_API_URL = `${USER_API}/specializations`;
export const ZONE_API_URL = `${USER_API}/zones`;
export const ADDRESS_API_URL = `${USER_API}/address`;
export const EQUIPMENT_API_URL = `${EQUIPMENT_API}/equipment`;
export const REQUEST_API_URL = `${REQUEST_API}/requests`;
export const ANALYTICS_API_URL = `${REQUEST_API}/analytics`;