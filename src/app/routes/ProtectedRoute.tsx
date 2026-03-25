import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/authStore'
import type { ReactNode } from 'react'

interface ProtectedRouteProps {
  children: ReactNode
  requireAdmin?: boolean
}

export function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, isInitialized, isValidating, validationError } = useAuthStore()
  const location = useLocation()

  // Show loading while auth is initializing from storage
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="ml-3 text-gray-600">Initializing...</p>
      </div>
    )
  }

  // Show loading while validating token with server
  if (isValidating) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="ml-3 text-gray-600">Validating authentication...</p>
      </div>
    )
  }

  // If validation failed or not authenticated - redirect to login
  if (!isAuthenticated || validationError) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />
  }

  // Requires admin but user is not admin
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

// Redirect authenticated users away from auth pages
interface PublicOnlyRouteProps {
  children: ReactNode
}

export function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  const { isAuthenticated, isAdmin, isInitialized, isValidating } = useAuthStore()
  const location = useLocation()

  // Show loading while auth is initializing from storage
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="ml-3 text-gray-600">Initializing...</p>
      </div>
    )
  }

  // Show loading while validating token with server
  if (isValidating) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="ml-3 text-gray-600">Validating authentication...</p>
      </div>
    )
  }

  // If authenticated, redirect to appropriate page
  if (isAuthenticated) {
    // Redirect to the page they came from, or home/admin based on role
    const from = location.state?.from?.pathname
    const defaultPath = isAdmin ? '/admin' : '/'
    return <Navigate to={from ?? defaultPath} replace />
  }

  return <>{children}</>
}
