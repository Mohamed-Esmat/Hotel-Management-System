import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { setupAxiosInterceptors } from "@/lib/api/axios";

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const {
    initialize,
    validateTokenWithServer,
    isInitialized,
    user,
    token,
    forceLogout,
  } = useAuthStore();

  useEffect(() => {
    // Setup axios interceptors with auth store
    setupAxiosInterceptors(forceLogout);

    // Phase 1: Initialize auth state from storage (synchronous)
    initialize();
  }, [initialize, forceLogout]);

  useEffect(() => {
    // Phase 2: Server validation (asynchronous) - only if we have user and token from storage
    if (isInitialized && user && token) {
      // Trigger server-side token validation
      validateTokenWithServer();
    }
  }, [isInitialized, user, token, validateTokenWithServer]);

  // Don't render children until auth is initialized from storage
  // Note: The ProtectedRoute and PublicOnlyRoute components will handle
  // validation loading states, so we only need to wait for initialization here
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="ml-3 text-gray-600">Loading...</p>
      </div>
    );
  }

  return <>{children}</>;
}
