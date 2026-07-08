import axios, { AxiosError } from "axios";
import keycloak from "@/lib/keycloak";
import type { ApiError } from "@/types";

// All requests go through the gateway (proxied to :8080 in dev, see
// vite.config.ts). The gateway is the only service that needs to be reachable
// from the browser — it fans requests out to userservice/activityservice/aiservice.
const axiosClient = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

axiosClient.interceptors.request.use(async (config) => {
  if (keycloak.token) {
    try {
      // Refresh proactively if the token is within 30s of expiring.
      await keycloak.updateToken(30);
    } catch {
      keycloak.login();
    }
    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: "Something went wrong. Please try again.",
      status: error.response?.status,
    };

    if (error.code === "ECONNABORTED") {
      apiError.message = "The request timed out. Check your connection and try again.";
    } else if (!error.response) {
      apiError.message = "Can't reach the server. Is the backend running?";
    } else if (error.response.status === 401) {
      apiError.message = "Your session expired. Please sign in again.";
      keycloak.login();
    } else if (error.response.status === 403) {
      apiError.message = "You don't have permission to do that.";
    } else if (error.response.status === 404) {
      apiError.message = "We couldn't find that.";
    } else if (error.response.status && error.response.status >= 500) {
      apiError.message = "The server hit a problem on its end.";
    } else if (typeof error.response.data === "object" && error.response.data && "message" in error.response.data) {
      apiError.message = String((error.response.data as { message: unknown }).message);
    }

    return Promise.reject(apiError);
  }
);

export default axiosClient;
