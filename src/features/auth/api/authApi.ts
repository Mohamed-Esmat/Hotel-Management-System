import { apiClient, createFormData } from '@/lib/api/axios'
import { PORTAL_URL, ADMIN_URL } from '@/lib/constants'
import type { AuthResponse } from '@/types'

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterData {
  userName: string
  email: string
  password: string
  confirmPassword: string
  phoneNumber: string
  country: string
  profileImage?: File
}

interface ForgotPasswordData {
  email: string
}

interface ResetPasswordData {
  email: string
  password: string
  confirmPassword: string
  seed: string // OTP code
}

interface ChangePasswordData {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

export const authApi = {
  // Portal (User) auth
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post(`${PORTAL_URL}/users/login`, credentials)
    return response.data
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const formData = createFormData({
      ...data,
      role: 'user',
    })
    const response = await apiClient.post(`${PORTAL_URL}/users`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },

  forgotPassword: async (data: ForgotPasswordData): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.post(`${PORTAL_URL}/users/forgot-password`, data)
    return response.data
  },

  resetPassword: async (data: ResetPasswordData): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.post(`${PORTAL_URL}/users/reset-password`, data)
    return response.data
  },

  changePassword: async (data: ChangePasswordData): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.post(`${PORTAL_URL}/users/change-password`, data)
    return response.data
  },

  // Token validation - checks if current token is still valid using existing endpoints
  validateToken: async (): Promise<{ success: boolean; valid: boolean }> => {
    try {
      // Use the favorite-rooms endpoint which requires authentication
      await apiClient.get(`${PORTAL_URL}/favorite-rooms`)
      return { success: true, valid: true }
    } catch (error) {
      return { success: true, valid: false }
    }
  },

  // Admin auth
  adminLogin: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post(`${ADMIN_URL}/users/login`, credentials)
    return response.data
  },

  // Admin token validation using dashboard endpoint
  adminValidateToken: async (): Promise<{ success: boolean; valid: boolean }> => {
    try {
      // Use the dashboard endpoint which requires admin authentication
      await apiClient.get(`${ADMIN_URL}/dashboard`)
      return { success: true, valid: true }
    } catch (error) {
      return { success: true, valid: false }
    }
  },

  // Admin change password
  adminChangePassword: async (data: ChangePasswordData): Promise<{ success: boolean; message: string }> => {
    const response = await apiClient.post(`${ADMIN_URL}/users/change-password`, data)
    return response.data
  },
}
