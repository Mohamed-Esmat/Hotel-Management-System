import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Eye, Trash2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { adminApi } from '@/features/admin/api/adminApi'
import { getErrorMessage } from '@/lib/api/axios'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { usePagination } from '@/hooks/usePagination'
import type { Booking } from '@/types'

function BookingDetailsDialog({ booking }: { booking: Booking }) {
  const [open, setOpen] = useState(false)

  const checkInDate = format(new Date(booking.startDate), 'MMM dd, yyyy')
  const checkOutDate = format(new Date(booking.endDate), 'MMM dd, yyyy')

  // Calculate nights
  const nights = Math.ceil((new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) / (1000 * 60 * 60 * 24))

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-[#4461F2] transition-colors">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <div className="bg-gradient-to-r from-[#4461F2] to-[#3651E2] px-6 py-4">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-xl font-semibold text-white flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Eye className="h-4 w-4 text-white" />
              </div>
              Booking Details
            </DialogTitle>
            <p className="text-white/80 text-sm mt-1">Complete booking information</p>
          </DialogHeader>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto">
          <div className="space-y-6">
            {/* Booking Info */}
            <div className="bg-[#F8F9FA] rounded-xl p-4 border-2 border-[#E9ECEF]">
              <h3 className="text-lg font-semibold text-[#152C5B] mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#4461F2] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">📋</span>
                </div>
                Booking Information
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                  <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Booking ID</h4>
                  <p className="text-[#152C5B] font-bold text-lg">#{booking._id.slice(-6).toUpperCase()}</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                  <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Status</h4>
                  <Badge
                    className={booking.status === 'completed'
                      ? "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9] font-semibold"
                      : "bg-[#E3F2FD] text-[#3252DF] hover:bg-[#E3F2FD] font-semibold"
                    }
                  >
                    {booking.status === 'completed' ? 'Completed' : 'Pending'}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                  <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Check-in</h4>
                  <p className="text-[#152C5B] font-semibold">{checkInDate}</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                  <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Check-out</h4>
                  <p className="text-[#152C5B] font-semibold">{checkOutDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                  <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Nights</h4>
                  <p className="text-[#152C5B] font-semibold">{nights} {nights === 1 ? 'night' : 'nights'}</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                  <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Total Price</h4>
                  <p className="text-2xl font-bold text-[#152C5B]">${booking.totalPrice}</p>
                </div>
              </div>
            </div>

            {/* Guest Info */}
            <div className="bg-[#F8F9FA] rounded-xl p-4 border-2 border-[#E9ECEF]">
              <h3 className="text-lg font-semibold text-[#152C5B] mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#1ABC9C] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">👤</span>
                </div>
                Guest Information
              </h3>

              {booking.user ? (
                <>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Name</h4>
                      <p className="text-[#152C5B] font-semibold">{booking.user.userName}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Email</h4>
                      <p className="text-[#152C5B] font-semibold">{booking.user.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Phone</h4>
                      <p className="text-[#152C5B] font-semibold">{booking.user.phoneNumber || 'N/A'}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Country</h4>
                      <p className="text-[#152C5B] font-semibold">{booking.user.country || 'N/A'}</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
                  <p className="text-amber-800 font-medium">Guest information not available</p>
                </div>
              )}
            </div>

            {/* Room Info */}
            <div className="bg-[#F8F9FA] rounded-xl p-4 border-2 border-[#E9ECEF]">
              <h3 className="text-lg font-semibold text-[#152C5B] mb-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#FF9800] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">🏠</span>
                </div>
                Room Information
              </h3>

              {booking.room ? (
                <>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Room Number</h4>
                      <p className="text-[#152C5B] font-semibold">Room {booking.room.roomNumber}</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Capacity</h4>
                      <p className="text-[#152C5B] font-semibold">{booking.room.capacity} guests</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Price per night</h4>
                      <p className="text-[#152C5B] font-semibold">${booking.room.price}/night</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 border border-[#E9ECEF]">
                      <h4 className="text-xs font-semibold text-[#B0B0B0] mb-2 uppercase tracking-wider">Discount</h4>
                      <p className="text-[#152C5B] font-semibold">{booking.room.discount}%</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
                  <p className="text-amber-800 font-medium">Room information not available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function UpdateStatusDialog({ booking }: { booking: Booking }) {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const updateStatusMutation = useMutation({
    mutationFn: (status: "pending" | "completed") => adminApi.updateBookingStatus(booking._id, status),
    onSuccess: () => {
      toast.success('Booking status updated successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'bookings'] })
      setOpen(false)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const newStatus = booking.status === 'pending' ? 'completed' : 'pending'

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-green-600 hover:text-green-700">
          <CheckCircle className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-[#152C5B] font-semibold">Update Booking Status</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-[#B0B0B0]">
            Are you sure you want to mark this booking as <span className="font-medium text-[#152C5B]">{newStatus}</span>?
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
              className="flex-1 bg-[#1ABC9C] hover:bg-[#16A085] text-white"
              disabled={updateStatusMutation.isPending}
              onClick={() => updateStatusMutation.mutate(newStatus)}
            >
              {updateStatusMutation.isPending ? 'Updating...' : `Mark as ${newStatus}`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function DeleteBookingDialog({ booking }: { booking: Booking }) {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const deleteBookingMutation = useMutation({
    mutationFn: () => adminApi.deleteBooking(booking._id),
    onSuccess: () => {
      toast.success('Booking deleted successfully!')
      queryClient.invalidateQueries({ queryKey: ['admin', 'bookings'] })
      setOpen(false)
    },
    onError: (error) => {
      toast.error(getErrorMessage(error))
    },
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-[#152C5B] font-semibold">Delete Booking</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-[#B0B0B0]">
            Are you sure you want to delete this booking for {booking.room ? `Room ${booking.room.roomNumber}` : 'this room'}? This action cannot be undone.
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
              disabled={deleteBookingMutation.isPending}
              onClick={() => deleteBookingMutation.mutate()}
            >
              {deleteBookingMutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function BookingsPage() {
  const { data: bookingsData, isLoading } = useQuery({
    queryKey: ['admin', 'bookings'],
    queryFn: () => adminApi.getAllBookings({ page: 1, size: 1000 }),
  })

  const bookings: Booking[] = bookingsData?.data?.booking || []

  // Pagination hook
  const {
    currentPage,
    totalPages,
    paginatedData,
    setCurrentPage,
    startIndex,
    endIndex,
    totalItems
  } = usePagination({ data: bookings, itemsPerPage: 15 })

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="flex justify-between items-center">
            <div className="h-8 bg-gray-200 rounded w-48" />
          </div>
          <div className="bg-gray-200 h-64 rounded-lg" />
        </div>
      </div>
    )
  }

  const pendingBookings = bookings.filter(booking => booking.status === 'pending').length
  const completedBookings = bookings.filter(booking => booking.status === 'completed').length
  const totalRevenue = bookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0)

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#152C5B]">Bookings Table Details</h1>
          <p className="text-[#B0B0B0] mt-1">You can check all booking details</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Total Bookings</div>
          <div className="text-2xl font-bold text-[#152C5B]">{bookings.length}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Pending</div>
          <div className="text-2xl font-bold text-[#3252DF]">{pendingBookings}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Completed</div>
          <div className="text-2xl font-bold text-[#1ABC9C]">{completedBookings}</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="text-[#B0B0B0] text-sm">Total Revenue</div>
          <div className="text-2xl font-bold text-[#152C5B]">${totalRevenue}</div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="text-[#152C5B] font-semibold">ID</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Guest</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Room</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Dates</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Total</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Status</TableHead>
              <TableHead className="text-[#152C5B] font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-[#B0B0B0]">
                  No bookings found.
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((booking, index) => {
                const checkIn = format(new Date(booking.startDate), 'MMM dd')
                const checkOut = format(new Date(booking.endDate), 'MMM dd')

                return (
                  <TableRow key={booking._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <TableCell className="font-medium text-[#152C5B]">
                      #{String(startIndex + index + 1).padStart(3, '0')}
                    </TableCell>
                    <TableCell className="font-medium text-[#152C5B]">
                      {booking.user ? booking.user.userName : 'Unknown User'}
                    </TableCell>
                    <TableCell className="text-[#152C5B]">
                      {booking.room ? `Room ${booking.room.roomNumber}` : 'Room Not Available'}
                    </TableCell>
                    <TableCell className="text-[#152C5B]">
                      {checkIn} - {checkOut}
                    </TableCell>
                    <TableCell className="font-medium text-[#152C5B]">
                      ${booking.totalPrice}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={booking.status === 'completed'
                          ? "bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]"
                          : "bg-[#E3F2FD] text-[#3252DF] hover:bg-[#E3F2FD]"
                        }
                      >
                        {booking.status === 'completed' ? 'Completed' : 'Pending'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <BookingDetailsDialog booking={booking} />
                        <UpdateStatusDialog booking={booking} />
                        <DeleteBookingDialog booking={booking} />
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t">
            <div className="text-sm text-[#B0B0B0]">
              Showing {startIndex + 1} to {endIndex} of {totalItems} entries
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
  )
}