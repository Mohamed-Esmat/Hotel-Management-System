import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { useAuthStore } from "@/features/auth/store/authStore";
import { authApi } from "@/features/auth/api/authApi";
import { getErrorMessage } from "@/lib/api/axios";
import { toast } from "sonner";

const adminLoginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type AdminLoginFormData = z.infer<typeof adminLoginSchema>;

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLoginFormData>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const adminLoginMutation = useMutation({
    mutationFn: authApi.adminLogin, // Use admin login endpoint
    onSuccess: (data) => {
      // Verify the user is actually an admin
      if (data.data.user.role !== "admin") {
        toast.error("Access denied. Admin credentials required.");
        return;
      }

      setAuth(data.data.user, data.data.token);
      toast.success("Welcome back, Admin!");

      // Always redirect admin to admin dashboard
      const from = location.state?.from?.pathname;
      const redirectTo = from?.startsWith("/admin") ? from : "/admin";
      navigate(redirectTo, { replace: true });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const onSubmit = (data: AdminLoginFormData) => {
    adminLoginMutation.mutate(data);
  };

  return (
    <div className="w-full">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-2 text-[#1A1A1A]">Admin Sign In</h1>
      <p className="text-sm text-[#B0B0B0] mb-8">Access the admin dashboard</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Email */}
        <div className="space-y-2">
          <Input
            type="email"
            placeholder="Admin Email"
            className="h-12 bg-[#F7F7F7] border-none rounded-lg"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <PasswordInput
            placeholder="Admin Password"
            className="h-12 bg-[#F7F7F7] border-none rounded-lg"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* Login Button */}
        <Button
          type="submit"
          className="w-full h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white rounded-lg text-base font-medium"
          disabled={adminLoginMutation.isPending}
        >
          {adminLoginMutation.isPending ? "Signing in..." : "Admin Login"}
        </Button>
      </form>

      {/* User Login Link */}
      <p className="mt-8 text-center text-sm text-[#B0B0B0]">
        Not an admin?{" "}
        <Link
          to="/auth/login"
          className="text-[#4461F2] hover:underline font-medium"
        >
          User Login
        </Link>
      </p>
    </div>
  );
}
