import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { bookingsApi } from "@/features/bookings/api/bookingsApi";
import type { Booking } from "@/types";

export default function BookingsPage() {
  const { data: bookingsData, isLoading, error } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: bookingsApi.getMyBookings,
  });

  const bookings = bookingsData?.data?.myBooking || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
          <div className="animate-pulse space-y-4 sm:space-y-6">
            <div className="h-6 sm:h-8 bg-gray-200 rounded w-48 sm:w-64 mb-4 sm:mb-8"></div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 sm:h-32 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">
            Something went wrong
          </h2>
          <p className="text-[#B0B0B0] mb-6">
            We couldn't load your bookings. Please try again.
          </p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'paid':
        return 'bg-[#1ABC9C] text-white';
      case 'pending':
        return 'bg-[#FF9500] text-white';
      case 'cancelled':
        return 'bg-[#FF385C] text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'paid':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'cancelled':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 max-w-7xl">
          <nav className="flex items-center space-x-2 text-sm mb-3 sm:mb-4">
            <Link to="/" className="text-[#B0B0B0] hover:text-[#4461F2] transition-colors">
              Home
            </Link>
            <span className="text-[#B0B0B0]">/</span>
            <span className="text-[#1A1A1A] font-medium">My Bookings</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">My Bookings</h1>
          <p className="text-base sm:text-lg text-[#B0B0B0] mt-2">
            Manage your reservations and view booking history
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
        {bookings.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-[#F7F7F7] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Calendar className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-[#B0B0B0]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-3 sm:mb-4">
              No bookings yet
            </h2>
            <p className="text-sm sm:text-base text-[#B0B0B0] mb-6 sm:mb-8 max-w-md mx-auto px-4">
              When you book a room, your reservations will appear here. Start exploring our amazing rooms!
            </p>
            <Button asChild className="bg-[#4461F2] hover:bg-[#3651E2] h-10 sm:h-11 px-6 sm:px-8 text-sm sm:text-base">
              <Link to="/rooms">Browse Rooms</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm sm:text-base text-[#B0B0B0]">
                Showing {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
              </p>
            </div>

            {bookings.map((booking: Booking) => {
              const nights = Math.ceil(
                (new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) /
                  (1000 * 60 * 60 * 24)
              );

              return (
                <Card key={booking._id} className="border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                      {/* Room Image */}
                      <div className="w-full lg:w-48 h-32 sm:h-40 rounded-xl overflow-hidden flex-shrink-0">
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-500 text-xs sm:text-sm">Room Image</span>
                        </div>
                      </div>

                      {/* Booking Details */}
                      <div className="flex-1 space-y-3 sm:space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A] mb-1">
                              {booking.room?.roomNumber ? `Room ${booking.room.roomNumber}` : 'Room Unknown'}
                            </h3>
                            <div className="flex items-center gap-1 text-[#B0B0B0]">
                              <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                              <span className="text-xs sm:text-sm">Jakarta, Indonesia</span>
                            </div>
                          </div>

                          <Badge className={`${getStatusColor(booking.status)} flex items-center gap-1 w-fit text-xs sm:text-sm`}>
                            {getStatusIcon(booking.status)}
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                          <div>
                            <p className="text-xs sm:text-sm text-[#B0B0B0] mb-1">Check-in</p>
                            <p className="font-medium text-sm sm:text-base text-[#1A1A1A]">
                              {new Date(booking.startDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm text-[#B0B0B0] mb-1">Check-out</p>
                            <p className="font-medium text-sm sm:text-base text-[#1A1A1A]">
                              {new Date(booking.endDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm text-[#B0B0B0] mb-1">Duration</p>
                            <p className="font-medium text-sm sm:text-base text-[#1A1A1A]">
                              {nights} night{nights !== 1 ? 's' : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-gray-100">
                          <div>
                            <p className="text-xs sm:text-sm text-[#B0B0B0]">Total paid</p>
                            <p className="text-lg sm:text-xl font-bold text-[#4461F2]">
                              ${(booking.totalPrice * 1.1).toFixed(2)}
                            </p>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                            <Button
                              asChild
                              variant="outline"
                              size="sm"
                              className="border-[#4461F2] text-[#4461F2] hover:bg-[#4461F2] hover:text-white text-xs sm:text-sm h-9 sm:h-10"
                            >
                              <Link to={`/bookings/${booking._id}`}>
                                View Details
                              </Link>
                            </Button>

                            {booking.status.toLowerCase() === 'confirmed' && (
                              <Button
                                asChild
                                size="sm"
                                className="bg-[#4461F2] hover:bg-[#3651E2] text-xs sm:text-sm h-9 sm:h-10"
                              >
                                <Link to={`/rooms/${booking.room?._id}`}>
                                  Book Again
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
