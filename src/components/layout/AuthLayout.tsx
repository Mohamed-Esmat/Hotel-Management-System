import { Outlet, useLocation } from 'react-router-dom'

// Import auth background images
import bgSignIn from '@/assets/auth/bg-signIn.jpg'
import bgSignUp from '@/assets/auth/bg-signup.jpg'
import bgForgotReset from '@/assets/auth/bg-forget-reset-pass.jpg'

// Different images/backgrounds for each auth page
const authImages = {
  '/auth/login': {
    title: 'Sign in to Staycation',
    subtitle: 'Homes as unique as you',
    image: bgSignIn,
  },
  '/auth/register': {
    title: 'Sign up to Staycation',
    subtitle: 'Homes as unique as you',
    image: bgSignUp,
  },
  '/auth/forgot-password': {
    title: 'Forgot password',
    subtitle: 'Homes as unique as you',
    image: bgForgotReset,
  },
  '/auth/reset-password': {
    title: 'Reset Password',
    subtitle: 'Homes as unique as you',
    image: bgForgotReset,
  },
}

export function AuthLayout() {
  const location = useLocation()
  const pageConfig = authImages[location.pathname as keyof typeof authImages] ?? authImages['/auth/login']

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile Header - Top branding section */}
      <div className="lg:hidden relative h-32 sm:h-40 overflow-hidden order-first">
        {/* Background Image */}
        <img
          src={pageConfig.image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Mobile overlay text - centered */}
        <div className="absolute inset-0 flex items-center justify-center text-white z-10 px-4">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">{pageConfig.title}</h2>
            <p className="text-sm sm:text-base opacity-90">{pageConfig.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-16 order-last lg:order-first">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>

      {/* Desktop Image Section - Right side */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden order-last">
        {/* Background Image */}
        <img
          src={pageConfig.image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Overlay text - bottom left */}
        <div className="absolute bottom-12 left-12 text-white max-w-md z-10">
          <h2 className="text-4xl font-bold mb-4">{pageConfig.title}</h2>
          <p className="text-xl opacity-90">{pageConfig.subtitle}</p>
        </div>
      </div>
    </div>
  )
}
