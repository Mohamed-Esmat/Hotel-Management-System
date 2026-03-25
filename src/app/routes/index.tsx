import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { ProtectedRoute, PublicOnlyRoute } from './ProtectedRoute'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { MainLayout } from '@/components/layout/MainLayout'
import { AdminLayout } from '@/components/layout/AdminLayout'

// Lazy load pages for better performance
const HomePage = lazy(() => import('@/features/rooms/components/HomePage'))
const RoomsListPage = lazy(() => import('@/features/rooms/components/RoomsListPage'))
const RoomDetailsPage = lazy(() => import('@/features/rooms/components/RoomDetailsPage'))
const FavoritesPage = lazy(() => import('@/features/favorites/components/FavoritesPage'))
const BookingsPage = lazy(() => import('@/features/booking/components/BookingsPage'))
const BookingDetailsPage = lazy(() => import('@/features/booking/components/BookingDetailsPage'))
const BookingPaymentPage = lazy(() => import('@/features/bookings/components/BookingPaymentPage'))
const BookingCompletionPage = lazy(() => import('@/features/bookings/components/BookingCompletionPage'))

// Auth pages
const LoginPage = lazy(() => import('@/features/auth/components/LoginPage'))
const AdminLoginPage = lazy(() => import('@/features/auth/components/AdminLoginPage'))
const RegisterPage = lazy(() => import('@/features/auth/components/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/features/auth/components/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('@/features/auth/components/ResetPasswordPage'))

// Admin pages
const AdminDashboardPage = lazy(() => import('@/features/admin/dashboard/components/DashboardPage'))
const AdminUsersPage = lazy(() => import('@/features/admin/users/components/UsersPage'))
const AdminRoomsPage = lazy(() => import('@/features/admin/rooms/components/RoomsPage'))
const AddNewRoomPage = lazy(() => import('@/features/admin/rooms/components/AddNewRoomPage'))
const AdminFacilitiesPage = lazy(() => import('@/features/admin/facilities/components/FacilitiesPage'))
const AdminAdsPage = lazy(() => import('@/features/admin/ads/components/AdsPage'))
const AdminBookingsPage = lazy(() => import('@/features/admin/bookings/components/BookingsPage'))
const AdminChangePasswordPage = lazy(() => import('@/features/admin/components/AdminChangePasswordPage'))

// Loading fallback
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>
  )
}

// Wrapper for lazy components
function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  // Auth routes (public only)
  {
    path: '/auth',
    element: (
      <PublicOnlyRoute>
        <AuthLayout />
      </PublicOnlyRoute>
    ),
    children: [
      {
        path: 'login',
        element: (
          <LazyPage>
            <LoginPage />
          </LazyPage>
        ),
      },
      {
        path: 'admin-login',
        element: (
          <LazyPage>
            <AdminLoginPage />
          </LazyPage>
        ),
      },
      {
        path: 'register',
        element: (
          <LazyPage>
            <RegisterPage />
          </LazyPage>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <LazyPage>
            <ForgotPasswordPage />
          </LazyPage>
        ),
      },
      {
        path: 'reset-password',
        element: (
          <LazyPage>
            <ResetPasswordPage />
          </LazyPage>
        ),
      },
    ],
  },

  // User portal routes
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <HomePage />
          </LazyPage>
        ),
      },
      {
        path: 'rooms',
        element: (
          <LazyPage>
            <RoomsListPage />
          </LazyPage>
        ),
      },
      {
        path: 'rooms/:id',
        element: (
          <LazyPage>
            <RoomDetailsPage />
          </LazyPage>
        ),
      },
      // Protected user routes
      {
        path: 'favorites',
        element: (
          <ProtectedRoute>
            <LazyPage>
              <FavoritesPage />
            </LazyPage>
          </ProtectedRoute>
        ),
      },
      {
        path: 'bookings',
        element: (
          <ProtectedRoute>
            <LazyPage>
              <BookingsPage />
            </LazyPage>
          </ProtectedRoute>
        ),
      },
      {
        path: 'bookings/:id',
        element: (
          <ProtectedRoute>
            <LazyPage>
              <BookingDetailsPage />
            </LazyPage>
          </ProtectedRoute>
        ),
      },
      // Booking flow routes
      {
        path: 'booking/:roomId/payment',
        element: (
          <ProtectedRoute>
            <LazyPage>
              <BookingPaymentPage />
            </LazyPage>
          </ProtectedRoute>
        ),
      },
      {
        path: 'booking/:roomId/completed',
        element: (
          <ProtectedRoute>
            <LazyPage>
              <BookingCompletionPage />
            </LazyPage>
          </ProtectedRoute>
        ),
      },
    ],
  },

  // Admin routes
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <AdminDashboardPage />
          </LazyPage>
        ),
      },
      {
        path: 'users',
        element: (
          <LazyPage>
            <AdminUsersPage />
          </LazyPage>
        ),
      },
      {
        path: 'rooms',
        element: (
          <LazyPage>
            <AdminRoomsPage />
          </LazyPage>
        ),
      },
      {
        path: 'rooms/new',
        element: (
          <LazyPage>
            <AddNewRoomPage />
          </LazyPage>
        ),
      },
      {
        path: 'facilities',
        element: (
          <LazyPage>
            <AdminFacilitiesPage />
          </LazyPage>
        ),
      },
      {
        path: 'ads',
        element: (
          <LazyPage>
            <AdminAdsPage />
          </LazyPage>
        ),
      },
      {
        path: 'bookings',
        element: (
          <LazyPage>
            <AdminBookingsPage />
          </LazyPage>
        ),
      },
      {
        path: 'change-password',
        element: (
          <LazyPage>
            <AdminChangePasswordPage />
          </LazyPage>
        ),
      },
    ],
  },

  // 404 fallback
  {
    path: '*',
    element: (
      <MainLayout />
    ),
    children: [
      {
        path: '*',
        element: (
          <div className="container py-20 text-center">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-muted-foreground mb-8">Page not found</p>
            <a href="/" className="text-primary hover:underline">
              Go back home
            </a>
          </div>
        ),
      },
    ],
  },
])
