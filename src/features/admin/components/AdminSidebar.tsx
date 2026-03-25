import {
  Home,
  Users,
  Building,
  Megaphone,
  Calendar,
  Settings,
  Lock,
  LogOut,
} from "lucide-react";

interface AdminSidebarProps {
  currentPage?: string;
}

export function AdminSidebar({ currentPage }: AdminSidebarProps) {
  const sidebarItems = [
    { icon: Home, label: "Home", id: "dashboard", href: "/admin" },
    { icon: Users, label: "Users", id: "users", href: "/admin/users" },
    { icon: Building, label: "Rooms", id: "rooms", href: "/admin/rooms" },
    { icon: Megaphone, label: "Ads", id: "ads", href: "/admin/ads" },
    {
      icon: Calendar,
      label: "Bookings",
      id: "bookings",
      href: "/admin/bookings",
    },
    {
      icon: Settings,
      label: "Facilities",
      id: "facilities",
      href: "/admin/facilities",
    },
  ];

  return (
    <div className="w-64 bg-[#3A4FE5] text-white flex flex-col fixed h-full">
      {/* Logo */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold">
            <span className="text-white">Stay</span>
            <span className="text-white/80">cation</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6">
        {sidebarItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
              item.id === currentPage ||
              (currentPage === "dashboard" && item.id === "dashboard")
                ? "bg-white/20 text-white border-r-4 border-white"
                : "text-white/80 hover:text-white hover:bg-white/10"
            }`}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </a>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-6 border-t border-white/20">
        <div className="space-y-3">
          <a
            href="/admin/change-password"
            className="flex items-center gap-3 w-full px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <Lock className="h-4 w-4" />
            Change password
          </a>
          <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
