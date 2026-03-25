import { useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'
import { Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { useAuthStore } from '@/features/auth/store/authStore'
import { authApi } from '@/features/auth/api/authApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'

const registerSchema = z.object({
  userName: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Please enter a valid email'),
  phoneNumber: z.string().min(10, 'Please enter a valid phone number'),
  country: z.string().min(2, 'Please enter your country'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type RegisterFormData = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [profileImage, setProfileImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      userName: '',
      email: '',
      phoneNumber: '',
      country: '',
      password: '',
      confirmPassword: '',
    },
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setImageError('Please select an image file')
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setImageError('Image must be less than 5MB')
        return
      }

      setProfileImage(file)
      setImageError(null)

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      setAuth(data.data.user, data.data.token)
      toast.success('Account created successfully!')
      navigate('/')
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const onSubmit = (data: RegisterFormData) => {
    if (!profileImage) {
      setImageError('Profile image is required')
      return
    }

    registerMutation.mutate({
      ...data,
      profileImage,
    })
  }

  return (
    <div className="w-full">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-[#1A1A1A]">Sign Up</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
        {/* Profile Image Upload */}
        <div className="flex justify-center mb-3 sm:mb-4">
          <div className="relative">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F7F7F7] border-2 border-dashed border-[#B0B0B0] flex items-center justify-center cursor-pointer hover:border-[#4461F2] transition-colors overflow-hidden"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Camera className="h-6 w-6 sm:h-8 sm:w-8 text-[#B0B0B0]" />
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            {imagePreview && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 bg-[#4461F2] rounded-full flex items-center justify-center text-white hover:bg-[#3651E2] transition-colors"
              >
                <Camera className="h-3 w-3 sm:h-4 sm:w-4" />
              </button>
            )}
          </div>
        </div>
        {imageError && (
          <p className="text-sm text-red-500 text-center -mt-2">{imageError}</p>
        )}
        <p className="text-xs text-[#B0B0B0] text-center -mt-2">
          Click to upload profile picture
        </p>

        {/* User Name */}
        <div className="space-y-1">
          <Input
            placeholder="User Name"
            className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
            {...register('userName')}
          />
          {errors.userName && (
            <p className="text-sm text-red-500">{errors.userName.message}</p>
          )}
        </div>

        {/* Phone Number & Country - Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-1">
            <Input
              placeholder="Phone Number"
              className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
              {...register('phoneNumber')}
            />
            {errors.phoneNumber && (
              <p className="text-sm text-red-500">{errors.phoneNumber.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <Input
              placeholder="Country"
              className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
              {...register('country')}
            />
            {errors.country && (
              <p className="text-sm text-red-500">{errors.country.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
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
        <div className="space-y-1">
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
        <div className="space-y-1">
          <PasswordInput
            placeholder="Confirm Password"
            className="h-11 sm:h-12 bg-[#F7F7F7] border-none rounded-lg text-sm sm:text-base"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Register Button */}
        <Button
          type="submit"
          className="w-full h-11 sm:h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white rounded-lg text-sm sm:text-base font-medium"
          disabled={registerMutation.isPending}
        >
          {registerMutation.isPending ? 'Creating account...' : 'Register'}
        </Button>
      </form>

      {/* Login Link */}
      <p className="mt-4 sm:mt-6 text-center text-sm text-[#B0B0B0]">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-[#4461F2] hover:underline font-medium">
          Login here!
        </Link>
      </p>
    </div>
  )
}
