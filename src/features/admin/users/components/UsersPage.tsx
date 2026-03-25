import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, Trash2, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { adminApi } from "@/features/admin/api/adminApi";
import { getErrorMessage } from "@/lib/api/axios";
import { toast } from "sonner";
import { usePagination } from "@/hooks/usePagination";
import type { User } from "@/types";

function UserDetailsDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-[#152C5B] font-semibold">
            User Details
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* User Avatar & Info */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.profileImage} alt={user.userName} />
              <AvatarFallback className="bg-[#3A4FE5] text-white text-lg">
                {user.userName?.charAt(0).toUpperCase() ?? "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-lg font-semibold text-[#152C5B]">
                {user.userName}
              </h3>
              <p className="text-[#B0B0B0]">{user.email}</p>
              <Badge
                className={
                  user.role === "admin"
                    ? "bg-[#E3F2FD] text-[#3252DF] hover:bg-[#E3F2FD]"
                    : "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]"
                }
              >
                {user.role === "admin" ? "Admin" : "User"}
              </Badge>
            </div>
          </div>

          {/* User Details */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-[#B0B0B0] mb-1">
                  Phone Number
                </h4>
                <p className="text-[#152C5B] font-medium">
                  {user.phoneNumber || "Not provided"}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#B0B0B0] mb-1">
                  Country
                </h4>
                <p className="text-[#152C5B] font-medium">
                  {user.country || "Not provided"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-[#B0B0B0] mb-1">
                  Account Status
                </h4>
                <Badge
                  className={
                    user.verified
                      ? "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]"
                      : "bg-[#FFE8E8] text-[#FF385C] hover:bg-[#FFE8E8]"
                  }
                >
                  {user.verified ? "Verified" : "Unverified"}
                </Badge>
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#B0B0B0] mb-1">
                  User ID
                </h4>
                <p className="text-[#152C5B] font-medium font-mono text-sm">
                  #{user._id.slice(-8).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DeleteUserDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const deleteUserMutation = useMutation({
    mutationFn: () => adminApi.deleteUser(user._id),
    onSuccess: () => {
      toast.success("User deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      setOpen(false);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-[#152C5B] font-semibold">
            Delete User
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-[#B0B0B0]">
            Are you sure you want to delete the user "{user.userName}"? This
            action cannot be undone and will remove all their data including
            bookings and reviews.
          </p>
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              disabled={deleteUserMutation.isPending}
              onClick={() => deleteUserMutation.mutate()}
            >
              {deleteUserMutation.isPending ? "Deleting..." : "Delete User"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: usersData, isLoading } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: () => adminApi.getAllUsers({ page: 1, size: 2000 }),
  });

  const users: User[] = usersData?.data?.users || [];

  const filteredUsers = users.filter(
    (user) =>
      user.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Pagination hook for filtered users
  const {
    currentPage,
    totalPages,
    paginatedData,
    setCurrentPage,
    startIndex,
    endIndex,
    totalItems
  } = usePagination({ data: filteredUsers, itemsPerPage: 12 })

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="flex justify-between items-center">
            <div className="h-8 bg-gray-200 rounded w-48" />
            <div className="h-10 bg-gray-200 rounded w-64" />
          </div>
          <div className="bg-gray-200 h-64 rounded-lg" />
        </div>
      </div>
    );
  }

  const totalUsers = users.length;
  const adminUsers = users.filter((user) => user.role === "admin").length;
  const regularUsers = users.filter((user) => user.role === "user").length;
  const verifiedUsers = users.filter((user) => user.verified).length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#152C5B]">
            Users Management
          </h1>
          <p className="text-[#B0B0B0] mt-1">
            Manage all user accounts and permissions
          </p>
        </div>

        {/* Search */}
        <div className="w-64">
          <Input
            type="search"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[#F7F7F7] border-none rounded-lg"
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Total Users</div>
          <div className="text-2xl font-bold text-[#152C5B]">{totalUsers}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Regular Users</div>
          <div className="text-2xl font-bold text-[#1ABC9C]">
            {regularUsers}
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Admins</div>
          <div className="text-2xl font-bold text-[#3252DF]">{adminUsers}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Verified</div>
          <div className="text-2xl font-bold text-[#4461F2]">
            {verifiedUsers}
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="text-[#152C5B] font-semibold">
                User
              </TableHead>
              <TableHead className="text-[#152C5B] font-semibold">
                Email
              </TableHead>
              <TableHead className="text-[#152C5B] font-semibold">
                Phone
              </TableHead>
              <TableHead className="text-[#152C5B] font-semibold">
                Country
              </TableHead>
              <TableHead className="text-[#152C5B] font-semibold">
                Role
              </TableHead>
              <TableHead className="text-[#152C5B] font-semibold">
                Status
              </TableHead>
              <TableHead className="text-[#152C5B] font-semibold">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-8 text-[#B0B0B0]"
                >
                  {searchQuery
                    ? "No users found matching your search."
                    : "No users found."}
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((user) => (
                <TableRow
                  key={user._id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={user.profileImage}
                          alt={user.userName}
                        />
                        <AvatarFallback className="bg-[#3A4FE5] text-white">
                          {user.userName?.charAt(0).toUpperCase() ?? "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-[#152C5B]">
                          {user.userName}
                        </div>
                        <div className="text-xs text-[#B0B0B0]">
                          ID: {user._id.slice(-8)}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-[#152C5B]">{user.email}</TableCell>
                  <TableCell className="text-[#152C5B]">
                    {user.phoneNumber || "—"}
                  </TableCell>
                  <TableCell className="text-[#152C5B]">
                    {user.country || "—"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        user.role === "admin"
                          ? "bg-[#E3F2FD] text-[#3252DF] hover:bg-[#E3F2FD]"
                          : "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]"
                      }
                    >
                      {user.role === "admin" ? "Admin" : "User"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        user.verified
                          ? "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]"
                          : "bg-[#FFE8E8] text-[#FF385C] hover:bg-[#FFE8E8]"
                      }
                    >
                      {user.verified ? (
                        <>
                          <UserCheck className="h-3 w-3 mr-1" />
                          Verified
                        </>
                      ) : (
                        <>
                          <UserX className="h-3 w-3 mr-1" />
                          Unverified
                        </>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <UserDetailsDialog user={user} />
                      <DeleteUserDialog user={user} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t">
            <div className="text-sm text-[#B0B0B0]">
              Showing {startIndex + 1} to {endIndex} of {totalItems} entries
              {searchQuery && ` (filtered from ${users.length} total users)`}
            </div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>

                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNumber: number;
                  if (totalPages <= 5) {
                    pageNumber = i + 1;
                  } else if (currentPage <= 3) {
                    pageNumber = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNumber = totalPages - 4 + i;
                  } else {
                    pageNumber = currentPage - 2 + i;
                  }

                  return (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        onClick={() => setCurrentPage(pageNumber)}
                        isActive={currentPage === pageNumber}
                        className="cursor-pointer"
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </div>
  );
}
