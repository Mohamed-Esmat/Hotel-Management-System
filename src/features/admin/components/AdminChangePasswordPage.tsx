import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/features/auth/api/authApi";

interface ChangePasswordForm {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function AdminChangePasswordPage() {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordForm>();

  const newPassword = watch("newPassword");

  const changePasswordMutation = useMutation({
    mutationFn: authApi.adminChangePassword,
    onSuccess: (response) => {
      toast.success(response.message || "Password changed successfully!");
      reset();
    },
    onError: (error: any) => {
      const message =
        error.response?.data?.message || "Failed to change password";
      toast.error(message);
    },
  });

  const onSubmit = (data: ChangePasswordForm) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    changePasswordMutation.mutate(data);
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#152C5B]">Change Password</h1>
          <p className="text-[#B0B0B0] mt-2">
            Update your admin account password to keep your account secure
          </p>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#E3F2FD] flex items-center justify-center">
                <KeyRound className="h-6 w-6 text-[#4461F2]" />
              </div>
              <div>
                <CardTitle className="text-lg text-[#152C5B]">
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Change your password to maintain account security
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Current Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="oldPassword"
                  className="text-sm font-medium text-[#152C5B]"
                >
                  Current Password
                </Label>
                <div className="relative">
                  <Input
                    id="oldPassword"
                    type={showOldPassword ? "text" : "password"}
                    placeholder="Enter your current password"
                    className="pr-12 border-gray-200 focus:border-[#4461F2] focus:ring-[#4461F2]"
                    {...register("oldPassword", {
                      required: "Current password is required",
                    })}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowOldPassword(!showOldPassword)}
                  >
                    {showOldPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.oldPassword && (
                  <p className="text-sm text-red-500">
                    {errors.oldPassword.message}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="newPassword"
                  className="text-sm font-medium text-[#152C5B]"
                >
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter your new password"
                    className="pr-12 border-gray-200 focus:border-[#4461F2] focus:ring-[#4461F2]"
                    {...register("newPassword", {
                      required: "New password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.newPassword && (
                  <p className="text-sm text-red-500">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium text-[#152C5B]"
                >
                  Confirm New Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your new password"
                    className="pr-12 border-gray-200 focus:border-[#4461F2] focus:ring-[#4461F2]"
                    {...register("confirmPassword", {
                      required: "Please confirm your new password",
                      validate: (value) =>
                        value === newPassword || "Passwords do not match",
                    })}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Password Requirements */}
              <div className="bg-[#F7F7F7] p-4 rounded-lg">
                <h4 className="text-sm font-medium text-[#152C5B] mb-2">
                  Password Requirements:
                </h4>
                <ul className="text-sm text-[#B0B0B0] space-y-1">
                  <li>• At least 6 characters long</li>
                  <li>• Different from your current password</li>
                  <li>• Should be unique and not easily guessable</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting || changePasswordMutation.isPending}
                  className="bg-[#4461F2] hover:bg-[#3651E1] text-white px-8"
                >
                  {changePasswordMutation.isPending
                    ? "Updating..."
                    : "Update Password"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => reset()}
                  className="border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Security Tips */}
        <Card className="border-none shadow-sm mt-6">
          <CardHeader>
            <CardTitle className="text-lg text-[#152C5B]">
              Security Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#B0B0B0]">
              <div>
                <h5 className="font-medium text-[#152C5B] mb-1">
                  Strong Password
                </h5>
                <p>
                  Use a combination of letters, numbers, and special characters
                </p>
              </div>
              <div>
                <h5 className="font-medium text-[#152C5B] mb-1">
                  Regular Updates
                </h5>
                <p>Change your password regularly for better security</p>
              </div>
              <div>
                <h5 className="font-medium text-[#152C5B] mb-1">
                  Unique Password
                </h5>
                <p>Don't reuse passwords from other accounts</p>
              </div>
              <div>
                <h5 className="font-medium text-[#152C5B] mb-1">
                  Keep it Private
                </h5>
                <p>Never share your password with anyone</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
