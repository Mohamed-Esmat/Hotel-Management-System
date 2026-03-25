import { useQuery } from "@tanstack/react-query";
import { Building, Users as UsersIcon, Megaphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminApi } from "../api/adminApi";

// Donut Chart matching Figma design
const DonutChart = ({ pending, completed }: { pending: number; completed: number }) => {
  const total = pending + completed;
  const pendingPercentage = (pending / total) * 100;
  const completedPercentage = (completed / total) * 100;

  // Calculate stroke dash
  const circumference = 2 * Math.PI * 45;
  const completedDash = (completedPercentage / 100) * circumference;
  const pendingDash = (pendingPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full transform -rotate-90">
          {/* Completed segment (green) */}
          <circle
            cx="80"
            cy="80"
            r="45"
            stroke="#1ABC9C"
            strokeWidth="20"
            fill="transparent"
            strokeDasharray={`${completedDash} ${circumference}`}
          />
          {/* Pending segment (blue) */}
          <circle
            cx="80"
            cy="80"
            r="45"
            stroke="#3252DF"
            strokeWidth="20"
            fill="transparent"
            strokeDasharray={`${pendingDash} ${circumference}`}
            strokeDashoffset={-completedDash}
          />
        </svg>
      </div>
      <div className="flex gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#3252DF]" />
          <span className="text-sm text-[#B0B0B0]">Pending ({pending})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#1ABC9C]" />
          <span className="text-sm text-[#B0B0B0]">Completed ({completed})</span>
        </div>
      </div>
    </div>
  );
};

// Bar Chart matching Figma design
const BarChart = ({ users, admins }: { users: number; admins: number }) => {
  const max = Math.max(users, admins);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#152C5B]">{users} User</span>
        </div>
        <div className="h-8 bg-[#F5F6F8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#3252DF] rounded-full"
            style={{ width: `${(users / max) * 100}%` }}
          />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#152C5B]">{admins} Admin</span>
        </div>
        <div className="h-8 bg-[#F5F6F8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1ABC9C] rounded-full"
            style={{ width: `${(admins / max) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: adminApi.getDashboardStats,
  });

  const dashboardStats = stats?.data;

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#B0B0B0]">
              Rooms
            </CardTitle>
            <div className="w-12 h-12 rounded-lg bg-[#E8F5E9] flex items-center justify-center">
              <Building className="h-6 w-6 text-[#1ABC9C]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#152C5B]">
              {dashboardStats?.rooms || 0}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#B0B0B0]">
              Facilities
            </CardTitle>
            <div className="w-12 h-12 rounded-lg bg-[#FFF3E0] flex items-center justify-center">
              <UsersIcon className="h-6 w-6 text-[#FF9800]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#152C5B]">
              {dashboardStats?.facilities || 0}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-[#B0B0B0]">
              Ads
            </CardTitle>
            <div className="w-12 h-12 rounded-lg bg-[#E3F2FD] flex items-center justify-center">
              <Megaphone className="h-6 w-6 text-[#2196F3]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#152C5B]">
              {dashboardStats?.ads || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-6">
        {/* Booking Stats - Donut Chart */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#152C5B]">
              Booking Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <DonutChart
              pending={dashboardStats?.bookings?.pending || 0}
              completed={dashboardStats?.bookings?.completed || 0}
            />
          </CardContent>
        </Card>

        {/* Users Stats - Bar Chart */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-[#152C5B]">
              Users
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <BarChart
              users={dashboardStats?.users?.user || 0}
              admins={dashboardStats?.users?.admin || 0}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
