import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { AUTH_TOKEN_KEY, USER_STORAGE_KEY } from '@/lib/constants'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isAdmin: boolean
  isInitialized: boolean
  isValidating: boolean // tracks if we're currently validating the token
  validationError: string | null // validation failure details
  // Actions
  setAuth: (user: User, token: string) => void
  logout: () => void
  forceLogout: () => void // For axios interceptor
  updateUser: (user: Partial<User>) => void
  initialize: () => void
  validateTokenWithServer: () => Promise<void>
  validateToken: () => boolean // Legacy method for local validation
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isAdmin: false,
      isInitialized: false,
      isValidating: false,
      validationError: null,

      setAuth: (user: User, token: string) => {
        // Store token separately in localStorage for axios interceptor
        localStorage.setItem(AUTH_TOKEN_KEY, token)
        set({
          user,
          token,
          isAuthenticated: true,
          isAdmin: user.role === 'admin',
          isInitialized: true,
          isValidating: false,
          validationError: null,
        })
      },

      logout: () => {
        localStorage.removeItem(AUTH_TOKEN_KEY)
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isAdmin: false,
          isInitialized: true,
          isValidating: false,
          validationError: null,
        })
      },

      // Force logout without redirect (called by axios interceptor)
      forceLogout: () => {
        localStorage.removeItem(AUTH_TOKEN_KEY)
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isAdmin: false,
          isInitialized: true,
          isValidating: false,
          validationError: null,
        })
      },

      updateUser: (updatedUser: Partial<User>) => {
        const currentUser = get().user
        if (currentUser) {
          const newUser = { ...currentUser, ...updatedUser }
          set({
            user: newUser,
            isAdmin: newUser.role === 'admin',
          })
        }
      },

      // Phase 1: Initialize from storage - NO server validation yet
      initialize: () => {
        const storedToken = localStorage.getItem(AUTH_TOKEN_KEY)
        const currentState = get()

        // If we have both stored token and persisted user - restore but DON'T authenticate yet
        if (storedToken && currentState.user) {
          set({
            token: storedToken, // Restore token to state
            isAuthenticated: false, // Don't authenticate until server validation
            isAdmin: false, // Don't set admin until validation
            isInitialized: true, // Mark as initialized (restored from storage)
            isValidating: false, // Not validating yet
            validationError: null,
          })
        }
        // If no token, clear everything to ensure clean state
        else if (!storedToken) {
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isAdmin: false,
            isInitialized: true,
            isValidating: false,
            validationError: null,
          })
        }
        // If token exists but no user, clear inconsistent state
        else {
          localStorage.removeItem(AUTH_TOKEN_KEY) // Clear invalid token
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isAdmin: false,
            isInitialized: true,
            isValidating: false,
            validationError: null,
          })
        }
      },

      // Phase 2: Server-side token validation
      validateTokenWithServer: async () => {
        const currentState = get()

        // Only validate if we have user and token from storage restore
        if (!currentState.user || !currentState.token) {
          return
        }

        set({ isValidating: true, validationError: null })

        try {
          // Dynamic import to avoid circular dependency
          const { authApi } = await import('@/features/auth/api/authApi')

          // Call appropriate validation endpoint based on user role
          const isAdmin = currentState.user.role === 'admin'
          const response = isAdmin
            ? await authApi.adminValidateToken()
            : await authApi.validateToken()

          if (response.valid) {
            // Validation successful - set authenticated state
            set({
              isAuthenticated: true,
              isAdmin: currentState.user.role === 'admin',
              isValidating: false,
              validationError: null,
            })
          } else {
            // Token is invalid - clear auth state
            localStorage.removeItem(AUTH_TOKEN_KEY)
            set({
              user: null,
              token: null,
              isAuthenticated: false,
              isAdmin: false,
              isValidating: false,
              validationError: 'Token validation failed',
            })
          }
        } catch (error) {
          // Validation failed - clear auth state
          const errorMessage = error instanceof Error ? error.message : 'Token validation failed'

          localStorage.removeItem(AUTH_TOKEN_KEY)
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isAdmin: false,
            isValidating: false,
            validationError: errorMessage,
          })
        }
      },

      // Legacy local validation method (kept for backward compatibility)
      validateToken: () => {
        const storedToken = localStorage.getItem(AUTH_TOKEN_KEY)
        const currentState = get()

        // Token exists and we have user data - consider valid
        if (storedToken && currentState.user && currentState.isAuthenticated) {
          return true
        }

        // No token or no user data - clear auth state
        if (!storedToken || !currentState.user) {
          get().forceLogout()
          return false
        }

        return false
      },
    }),
    {
      name: USER_STORAGE_KEY,
      // Only persist user and token, not runtime state
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
)

// Selector hooks for specific state pieces
export const useUser = () => useAuthStore((state) => state.user)
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated)
export const useIsAdmin = () => useAuthStore((state) => state.isAdmin)
export const useIsInitialized = () => useAuthStore((state) => state.isInitialized)
export const useIsValidating = () => useAuthStore((state) => state.isValidating)
export const useValidationError = () => useAuthStore((state) => state.validationError)

// Get auth store instance for axios interceptor
export const getAuthStore = () => useAuthStore.getState()
