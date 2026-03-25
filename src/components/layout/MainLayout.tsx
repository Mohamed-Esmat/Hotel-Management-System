import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "@/features/auth/store/authStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut, LayoutDashboard, Heart, Calendar, Menu, X } from "lucide-react";

export function MainLayout() {
  const { user, isAuthenticated, isAdmin, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isHomePage = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Responsive Design */}
      <header className={`${isHomePage ? "absolute" : "sticky"} top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-20 py-4 lg:py-6`}>
        <div className="flex items-center justify-between">
          {/* Logo - Staycation. */}
          <Link to="/" className="flex items-center z-60">
            <span className="text-lg sm:text-xl lg:text-[26px] font-medium">
              <span className="text-[#3252DF]">Stay</span>
              <span className="text-[#152C5B]">cation.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                location.pathname === "/"
                  ? "text-[#152C5B]"
                  : "text-[#B0B0B0] hover:text-[#3252DF]"
              }`}
            >
              Home
            </Link>
            <Link
              to="/rooms"
              className={`font-medium transition-colors ${
                location.pathname === "/rooms"
                  ? "text-[#152C5B]"
                  : "text-[#B0B0B0] hover:text-[#3252DF]"
              }`}
            >
              Explore
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/bookings"
                  className={`font-medium transition-colors ${
                    location.pathname === "/bookings"
                      ? "text-[#152C5B]"
                      : "text-[#B0B0B0] hover:text-[#3252DF]"
                  }`}
                >
                  My Bookings
                </Link>
                <Link
                  to="/favorites"
                  className={`font-medium transition-colors ${
                    location.pathname === "/favorites"
                      ? "text-[#152C5B]"
                      : "text-[#B0B0B0] hover:text-[#3252DF]"
                  }`}
                >
                  Favorites
                </Link>

                {/* User Profile Dropdown */}
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 ml-4 focus:outline-none">
                      <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#F5F5F5] overflow-hidden">
                        {user?.profileImage ? (
                          <img
                            src={user.profileImage}
                            alt={user.userName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#3252DF] flex items-center justify-center text-white font-medium text-sm lg:text-base">
                            {user?.userName?.charAt(0).toUpperCase() || "U"}
                          </div>
                        )}
                      </div>
                      <ChevronDown className="h-3 w-3 lg:h-4 lg:w-4 text-[#152C5B]" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-56 bg-white border border-gray-200 shadow-lg rounded-lg main-dropdown"
                    align="end"
                    sideOffset={8}
                    alignOffset={-50}
                  >
                    <div className="flex items-center gap-3 p-3 bg-white">
                      <div className="w-10 h-10 rounded-full bg-[#3252DF] flex items-center justify-center text-white font-medium">
                        {user?.userName?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div className="flex flex-col">
                        <p className="text-sm font-medium text-[#152C5B]">
                          {user?.userName}
                        </p>
                        <p className="text-xs text-[#B0B0B0]">{user?.email}</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator className="bg-gray-100" />
                    <DropdownMenuItem asChild className="bg-white hover:bg-gray-50">
                      <Link to="/bookings" className="cursor-pointer">
                        <Calendar className="mr-2 h-4 w-4" />
                        My Bookings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="bg-white hover:bg-gray-50">
                      <Link to="/favorites" className="cursor-pointer">
                        <Heart className="mr-2 h-4 w-4" />
                        Favorites
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator className="bg-gray-100" />
                        <DropdownMenuItem asChild className="bg-white hover:bg-gray-50">
                          <Link to="/admin" className="cursor-pointer">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Admin Dashboard
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator className="bg-gray-100" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-red-500 bg-white hover:bg-red-50"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link
                  to="/auth/login"
                  className="text-[#B0B0B0] font-medium hover:text-[#3252DF] transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/auth/register"
                  className="text-[#B0B0B0] font-medium hover:text-[#3252DF] transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#152C5B] hover:text-[#3252DF] transition-colors z-60"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50">
            <nav className="flex flex-col py-4">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className={`px-4 py-3 font-medium transition-colors ${
                  location.pathname === "/"
                    ? "text-[#3252DF] bg-blue-50"
                    : "text-[#152C5B] hover:text-[#3252DF] hover:bg-gray-50"
                }`}
              >
                Home
              </Link>
              <Link
                to="/rooms"
                onClick={closeMobileMenu}
                className={`px-4 py-3 font-medium transition-colors ${
                  location.pathname === "/rooms"
                    ? "text-[#3252DF] bg-blue-50"
                    : "text-[#152C5B] hover:text-[#3252DF] hover:bg-gray-50"
                }`}
              >
                Explore
              </Link>

              {isAuthenticated ? (
                <>
                  <Link
                    to="/bookings"
                    onClick={closeMobileMenu}
                    className={`px-4 py-3 font-medium transition-colors flex items-center ${
                      location.pathname === "/bookings"
                        ? "text-[#3252DF] bg-blue-50"
                        : "text-[#152C5B] hover:text-[#3252DF] hover:bg-gray-50"
                    }`}
                  >
                    <Calendar className="mr-3 h-4 w-4" />
                    My Bookings
                  </Link>
                  <Link
                    to="/favorites"
                    onClick={closeMobileMenu}
                    className={`px-4 py-3 font-medium transition-colors flex items-center ${
                      location.pathname === "/favorites"
                        ? "text-[#3252DF] bg-blue-50"
                        : "text-[#152C5B] hover:text-[#3252DF] hover:bg-gray-50"
                    }`}
                  >
                    <Heart className="mr-3 h-4 w-4" />
                    Favorites
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={closeMobileMenu}
                      className="px-4 py-3 text-[#152C5B] font-medium hover:text-[#3252DF] hover:bg-gray-50 transition-colors flex items-center"
                    >
                      <LayoutDashboard className="mr-3 h-4 w-4" />
                      Admin Dashboard
                    </Link>
                  )}

                  <div className="border-t border-gray-100 mt-2 pt-2">
                    <div className="flex items-center px-4 py-3 bg-gray-50">
                      <div className="w-8 h-8 rounded-full bg-[#3252DF] flex items-center justify-center text-white font-medium text-sm mr-3">
                        {user?.userName?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#152C5B]">
                          {user?.userName}
                        </p>
                        <p className="text-xs text-[#B0B0B0]">{user?.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        closeMobileMenu();
                      }}
                      className="w-full px-4 py-3 text-left text-red-500 font-medium hover:bg-red-50 transition-colors flex items-center"
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="border-t border-gray-100 mt-2 pt-2">
                  <Link
                    to="/auth/login"
                    onClick={closeMobileMenu}
                    className="block px-4 py-3 text-[#152C5B] font-medium hover:text-[#3252DF] hover:bg-gray-50 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/auth/register"
                    onClick={closeMobileMenu}
                    className="block px-4 py-3 text-[#3252DF] font-medium bg-blue-50 hover:bg-blue-100 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-25 z-40"
          onClick={closeMobileMenu}
        />
      )}

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
