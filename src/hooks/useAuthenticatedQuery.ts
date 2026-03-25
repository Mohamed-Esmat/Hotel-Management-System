import {
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import {
  useIsAuthenticated,
  useIsInitialized,
  useIsValidating,
} from "@/features/auth/store/authStore";

/**
 * A wrapper around useQuery that only executes when the user is authenticated and initialized
 * This prevents API calls from being made before auth state is properly restored and validated
 */
export function useAuthenticatedQuery<
  TQueryFnData = unknown,
  TError = unknown,
  TData = TQueryFnData,
>(
  options: UseQueryOptions<TQueryFnData, TError, TData>,
): UseQueryResult<TData, TError> {
  const isAuthenticated = useIsAuthenticated();
  const isInitialized = useIsInitialized();
  const isValidating = useIsValidating();

  // Only enable the query if:
  // 1. Auth is initialized (restored from storage)
  // 2. NOT currently validating token with server
  // 3. User is authenticated (server validation passed)
  // 4. Query is not explicitly disabled
  const shouldEnable =
    isInitialized &&
    !isValidating &&
    isAuthenticated &&
    options.enabled !== false;

  return useQuery({
    ...options,
    enabled: shouldEnable,
  });
}

/**
 * A wrapper for queries that can run without authentication
 * But still waits for auth initialization to complete
 */
export function useInitializedQuery<
  TQueryFnData = unknown,
  TError = unknown,
  TData = TQueryFnData,
>(
  options: UseQueryOptions<TQueryFnData, TError, TData>,
): UseQueryResult<TData, TError> {
  const isInitialized = useIsInitialized();

  // Only enable the query if auth is initialized (regardless of auth status)
  const shouldEnable = isInitialized && options.enabled !== false;

  return useQuery({
    ...options,
    enabled: shouldEnable,
  });
}
