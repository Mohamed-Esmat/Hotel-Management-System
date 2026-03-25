import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { useAuthStore } from '@/features/auth/store/authStore'
import { authApi } from '@/features/auth/api/authApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const setAuth = useAuthStore((state) => state.setAuth)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setAuth(data.data.user, data.data.token)
      toast.success('Welcome back!')
      const from = location.state?.from?.pathname ?? '/'
      navigate(from, { replace: true })
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data)
  }

  return (
    <div className="w-full">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-[#1A1A1A]">Sign In</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
        {/* Email */}
        <div className="space-y-2">
          <Input
            type="email"
            placeholder="Email"
            className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
            {...register('email')}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <PasswordInput
            placeholder="Password"
            className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
            {...register('password')}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* Forgot Password Link */}
        <div className="text-right">
          <Link
            to="/auth/forgot-password"
            className="text-sm text-[#4461F2] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Login Button */}
        <Button
          type="submit"
          className="w-full h-11 sm:h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white rounded-lg text-sm sm:text-base font-medium"
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? 'Signing in...' : 'Login'}
        </Button>
      </form>

      {/* Register Link */}
      <p className="mt-6 sm:mt-8 text-center text-sm text-[#B0B0B0]">
        Don't have an account?{' '}
        <Link to="/auth/register" className="text-[#4461F2] hover:underline font-medium">
          Register here!
        </Link>
      </p>

      {/* Admin Login Link */}
      <p className="mt-3 sm:mt-4 text-center text-sm text-[#B0B0B0]">
        Admin user?{' '}
        <Link to="/auth/admin-login" className="text-[#4461F2] hover:underline font-medium">
          Admin Login
        </Link>
      </p>
    </div>
  )
}
