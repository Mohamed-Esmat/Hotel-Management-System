import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { authApi } from '@/features/auth/api/authApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email'),
})

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>

export default function ForgotPasswordPage() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  const forgotPasswordMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: () => {
      toast.success('Reset code sent to your email!')
      navigate('/auth/reset-password', { state: { email: getValues('email') } })
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const onSubmit = (data: ForgotPasswordFormData) => {
    forgotPasswordMutation.mutate(data)
  }

  return (
    <div className="w-full">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-[#1A1A1A]">Forgot Password</h1>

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

        {/* Send Mail Button */}
        <Button
          type="submit"
          className="w-full h-11 sm:h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white rounded-lg text-sm sm:text-base font-medium"
          disabled={forgotPasswordMutation.isPending}
        >
          {forgotPasswordMutation.isPending ? 'Sending...' : 'Send mail'}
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
