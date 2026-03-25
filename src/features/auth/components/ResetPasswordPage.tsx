import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { authApi } from '@/features/auth/api/authApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'

const resetPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  seed: z.string().min(4, 'Please enter the reset code'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const emailFromState = location.state?.email ?? ''

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: emailFromState,
      seed: '',
      password: '',
      confirmPassword: '',
    },
  })

  const resetPasswordMutation = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      toast.success('Password reset successfully!')
      navigate('/auth/login')
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const onSubmit = (data: ResetPasswordFormData) => {
    resetPasswordMutation.mutate(data)
  }

  return (
    <div className="w-full">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-[#1A1A1A]">Reset Password</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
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

        {/* OTP/Reset Code */}
        <div className="space-y-2">
          <Input
            placeholder="OTP"
            className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
            {...register('seed')}
          />
          {errors.seed && (
            <p className="text-sm text-red-500">{errors.seed.message}</p>
          )}
        </div>

        {/* New Password */}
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

        {/* Confirm Password */}
        <div className="space-y-2">
          <PasswordInput
            placeholder="Confirm Password"
            className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Reset Button */}
        <Button
          type="submit"
          className="w-full h-11 sm:h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white rounded-lg text-sm sm:text-base font-medium"
          disabled={resetPasswordMutation.isPending}
        >
          {resetPasswordMutation.isPending ? 'Resetting...' : 'Reset'}
        </Button>
      </form>

      {/* Back to Login Link */}
      <p className="mt-6 sm:mt-8 text-center text-sm text-[#B0B0B0]">
        Remember your password?{' '}
        <Link to="/auth/login" className="text-[#4461F2] hover:underline font-medium">
          Login here!
        </Link>
      </p>
    </div>
  )
}
