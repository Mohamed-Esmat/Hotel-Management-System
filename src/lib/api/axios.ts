/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { API_BASE_URL, AUTH_TOKEN_KEY } from "@/lib/constants";

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth store callback and getter - will be set by setupAxiosInterceptors
let forceLogoutCallback: (() => void) | null = null;
let getAuthStoreState: (() => any) | null = null;

// Function to setup interceptors with auth store reference
export const setupAxiosInterceptors = (logoutCallback: () => void) => {
  forceLogoutCallback = logoutCallback;

  // Dynamic import to get auth store state (avoids circular dependency)
  import("@/features/auth/store/authStore").then((module) => {
    getAuthStoreState = module.getAuthStore;
  });
};

// Request interceptor - attach auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      // Token already includes 'Bearer ' prefix from API response
      config.headers.Authorization = token;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

// Response interceptor - handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle 401 Unauthorized - sync with auth store
    if (error.response?.status === 401) {
      const currentUrl = window.location.pathname;
      const isOnAuthPage = currentUrl.startsWith("/auth");

      // Get auth store state if available
      const authState = getAuthStoreState?.();
      const isValidating = authState?.isValidating || false;

      // Determine if this is a validation request
      const isValidationRequest =
        error.config?.url?.includes("/favorite-rooms") ||
        error.config?.url?.includes("/dashboard");

      // Clear localStorage token
      localStorage.removeItem(AUTH_TOKEN_KEY);

      // Handle different 401 scenarios:
      if (isValidationRequest) {
        // This is a validation request - let the validation process handle the auth state
        // Don't call forceLogout or redirect, just let the error propagate to validateTokenWithServer
        console.debug(
          "Token validation failed - letting validation process handle auth state",
        );
      } else if (isValidating) {
        // We're currently validating - don't interfere, let validation complete
        console.debug(
          "401 during validation - letting validation process complete",
        );
      } else if (!isOnAuthPage) {
        // Operational 401 during normal usage - handle logout and redirect
        if (forceLogoutCallback) {
          forceLogoutCallback();
        }

        // Use setTimeout to avoid redirect during React render
        setTimeout(() => {
          if (typeof window !== "undefined") {
            window.location.href = "/auth/login";
          }
        }, 100);
      }
      // If we're already on auth page, just let the error propagate
    }
    return Promise.reject(error);
  },
);

// Helper to create FormData for file uploads
export function createFormData(data: Record<string, unknown>): FormData {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
      // Handle arrays (e.g., multiple files or facilities)
      value.forEach((item) => {
        if (item instanceof File) {
          formData.append(key, item);
        } else {
          formData.append(key, String(item));
        }
      });
    } else if (value instanceof File) {
      formData.append(key, value);
    } else {
      formData.append(key, String(value));
    }
  });

  return formData;
}

// Type-safe error message extractor
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    // Try to get message from response data
    const message = error.response?.data?.message;
    if (typeof message === "string") return message;

    // Fallback to status text or generic message
    return error.response?.statusText ?? error.message ?? "An error occurred";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred";
}
