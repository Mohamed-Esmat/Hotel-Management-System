import { useState } from "react";
import { Search, Bell, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminHeader() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B0B0B0]" />
            <Input
              placeholder="Search anything..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#F7F7F7] border-0 focus-visible:ring-1 focus-visible:ring-[#4461F2]"
            />
          </div>
        </div>

        {/* Profile & Notifications */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-[#B0B0B0] hover:text-[#4461F2] transition-colors">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 bg-[#FF385C] hover:bg-[#FF385C] text-xs">
              3
            </Badge>
          </button>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 h-auto p-1"
              >
                <div className="w-8 h-8 bg-[#4461F2] rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">A</span>
                </div>
                <ChevronDown className="h-4 w-4 text-[#B0B0B0]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="bg-white border border-gray-200 shadow-lg rounded-lg"
              align="end"
              sideOffset={8}
              alignOffset={-10}
            >
              <DropdownMenuItem className="bg-white hover:bg-gray-50">Profile</DropdownMenuItem>
              <DropdownMenuItem className="bg-white hover:bg-gray-50">Settings</DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-100" />
              <DropdownMenuItem className="bg-white hover:bg-red-50 text-red-600">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
