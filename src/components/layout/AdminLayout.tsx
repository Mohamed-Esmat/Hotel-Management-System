import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/features/auth/store/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Bed,
  Settings,
  Megaphone,
  CalendarCheck,
  LogOut,
  Home,
  Users,
  Search,
  Bell,
  Menu,
  X,
  Lock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'

const sidebarItems = [
  {
    title: 'Home',
    href: '/admin',
    icon: Home,
  },
  {
    title: 'Users',
    href: '/admin/users',
    icon: Users,
  },
  {
    title: 'Rooms',
    href: '/admin/rooms',
    icon: Bed,
  },
  {
    title: 'Ads',
    href: '/admin/ads',
    icon: Megaphone,
  },
  {
    title: 'Bookings',
    href: '/admin/bookings',
    icon: CalendarCheck,
  },
  {
    title: 'Facilities',
    href: '/admin/facilities',
    icon: Settings,
  },
]

export function AdminLayout() {
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/auth/login')
  }

  return (
    <div className="min-h-screen flex bg-[#F8F9FA] admin-layout">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Dark Blue matching Figma */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 bg-[#3A4FE5] transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static',
          sidebarCollapsed ? 'lg:w-16' : 'lg:w-64',
          sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-[#4C5FE6]">
            <Link to="/admin" className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <LayoutDashboard className="h-5 w-5 text-[#3A4FE5]" />
              </div>
              {!sidebarCollapsed && (
                <span className="text-xl font-bold text-white truncate">Staycation</span>
              )}
            </Link>

            {/* Mobile close button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-[#4C5FE6] flex-shrink-0"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>

            {/* Desktop collapse button */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden lg:flex text-white hover:bg-[#4C5FE6] flex-shrink-0",
                sidebarCollapsed && "mx-auto"
              )}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              {sidebarCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Navigation */}
          <nav className={cn("flex-1 py-4 sm:py-6 space-y-1 sm:space-y-2", sidebarCollapsed ? "px-2" : "px-3 sm:px-4")}>
            {sidebarItems.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== '/admin' && location.pathname.startsWith(item.href))

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg text-sm font-medium transition-all duration-200 relative group touch-manipulation',
                    sidebarCollapsed ? 'px-3 py-3 justify-center' : 'px-3 sm:px-4 py-3 sm:py-3',
                    isActive
                      ? 'bg-white text-[#3A4FE5] shadow-sm'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  )}
                  onClick={() => setSidebarOpen(false)}
                  title={sidebarCollapsed ? item.title : undefined}
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="truncate">{item.title}</span>
                  )}

                  {/* Tooltip for collapsed state */}
                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.title}
                    </div>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Bottom Actions */}
          <div className={cn("pb-4 sm:pb-6 space-y-1 sm:space-y-2", sidebarCollapsed ? "px-2" : "px-3 sm:px-4")}>
            <Link
              to="/admin/change-password"
              className={cn(
                "flex items-center gap-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 relative group touch-manipulation",
                sidebarCollapsed ? "px-3 py-3 justify-center" : "px-3 sm:px-4 py-3"
              )}
              title={sidebarCollapsed ? "Change password" : undefined}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <Lock className="h-5 w-5 flex-shrink-0" />
              {!sidebarCollapsed && <span className="truncate">Change password</span>}

              {/* Tooltip for collapsed state */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                  Change password
                </div>
              )}
            </Link>

            <button
              onClick={handleLogout}
              className={cn(
                "flex items-center gap-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 w-full text-left relative group touch-manipulation",
                sidebarCollapsed ? "px-3 py-3 justify-center" : "px-3 sm:px-4 py-3"
              )}
              title={sidebarCollapsed ? "Logout" : undefined}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {!sidebarCollapsed && <span className="truncate">Logout</span>}

              {/* Tooltip for collapsed state */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                  Logout
                </div>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar - White with search */}
        <header className="sticky top-0 z-40 flex h-14 sm:h-16 items-center gap-2 sm:gap-4 bg-white border-b border-gray-200 px-4 sm:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden flex-shrink-0"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Search Bar - Hidden on very small screens, shown on sm+ */}
          <div className="hidden sm:flex flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-10 bg-[#F5F6F8] border-none h-9 sm:h-10 rounded-lg w-full text-sm"
            />
          </div>

          {/* Mobile search button - only on xs screens */}
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden flex-shrink-0"
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* Right side actions */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative flex-shrink-0">
              <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="absolute -top-1 -right-1 h-2 w-2 sm:h-3 sm:w-3 bg-red-500 rounded-full"></span>
            </Button>

            {/* User menu */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 sm:h-10 w-auto rounded-full px-2 sm:px-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Avatar className="h-6 w-6 sm:h-8 sm:w-8">
                      <AvatarImage src={user?.profileImage} alt={user?.userName} />
                      <AvatarFallback className="bg-[#3A4FE5] text-white text-xs sm:text-sm">
                        {user?.userName?.charAt(0).toUpperCase() ?? 'A'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:flex flex-col text-left">
                      <span className="text-sm font-medium text-[#152C5B]">{user?.userName}</span>
                      <span className="text-xs text-[#B0B0B0]">Admin</span>
                    </div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 bg-white border border-gray-200 shadow-lg rounded-lg admin-dropdown"
                align="end"
                sideOffset={8}
              >
                <div className="flex items-center gap-2 p-2 bg-white">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.profileImage} alt={user?.userName} />
                    <AvatarFallback className="bg-[#3A4FE5] text-white">
                      {user?.userName?.charAt(0).toUpperCase() ?? 'A'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-0.5">
                    <p className="text-sm font-medium text-[#152C5B]">{user?.userName}</p>
                    <p className="text-xs text-[#B0B0B0]">{user?.email}</p>
                  </div>
                </div>
                <DropdownMenuSeparator className="bg-gray-100" />
                <DropdownMenuItem asChild className="bg-white hover:bg-gray-50">
                  <Link to="/" className="cursor-pointer">
                    <Home className="mr-2 h-4 w-4" />
                    Back to Portal
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-100" />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 bg-white hover:bg-red-50">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content - White background */}
        <main className="flex-1 bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}