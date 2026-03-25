import { useParams, useSearchParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { bookingsApi } from "@/features/bookings/api/bookingsApi";

export default function BookingCompletionPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [searchParams] = useSearchParams();

  // Get booking ID from URL params
  const bookingId = searchParams.get("bookingId") || "";

  // Fetch booking details
  const { data: bookingData } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => bookingsApi.getBookingDetails(bookingId!),
    enabled: !!bookingId,
  });

  const booking = bookingData?.data?.booking || null;

  const nights = booking
    ? Math.ceil(
        (new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      )
    : 0;

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Header with Progress */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 max-w-7xl">
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center space-x-1 sm:space-x-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1ABC9C] text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">
                  Payment
                </span>
              </div>

              <div className="w-6 sm:w-12 h-0.5 bg-[#1ABC9C]"></div>

              <div className="flex items-center space-x-1 sm:space-x-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1ABC9C] text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A] hidden sm:inline">
                  Confirmation
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A] sm:hidden">
                  Confirm
                </span>
              </div>

              <div className="w-6 sm:w-12 h-0.5 bg-[#1ABC9C]"></div>

              <div className="flex items-center space-x-1 sm:space-x-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1ABC9C] text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                  <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A] hidden sm:inline">
                  Completion
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A] sm:hidden">
                  Done
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16 max-w-4xl">
        <div className="text-center space-y-6 sm:space-y-8">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-[#1ABC9C] rounded-full flex items-center justify-center">
              <CheckCircle className="h-10 w-10 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-white" />
            </div>
          </div>

          {/* Success Message */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]">
              Yay! Completed
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-[#B0B0B0] max-w-2xl mx-auto leading-relaxed px-4">
              We will inform you via email later once the transaction has been
              accepted
            </p>
          </div>

          {/* Booking Summary Card */}
          <Card className="max-w-lg mx-auto border-gray-100">
            <CardContent className="p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-[#1A1A1A] mb-3 sm:mb-4">
                Booking Summary
              </h3>
              <div className="space-y-2 sm:space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-[#B0B0B0]">Booking ID</span>
                  <span className="text-sm sm:text-base text-[#1A1A1A] font-medium break-all ml-4">
                    {booking?._id || bookingId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-[#B0B0B0]">Room ID</span>
                  <span className="text-sm sm:text-base text-[#1A1A1A] font-medium">{roomId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-[#B0B0B0]">Check-in</span>
                  <span className="text-sm sm:text-base text-[#1A1A1A] font-medium">
                    {booking ? new Date(booking.startDate).toLocaleDateString() : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-[#B0B0B0]">Check-out</span>
                  <span className="text-sm sm:text-base text-[#1A1A1A] font-medium">
                    {booking ? new Date(booking.endDate).toLocaleDateString() : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-[#B0B0B0]">Nights</span>
                  <span className="text-sm sm:text-base text-[#1A1A1A] font-medium">
                    {nights} night{nights !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="border-t pt-2 sm:pt-3">
                  <div className="flex justify-between">
                    <span className="text-base sm:text-lg font-semibold text-[#1A1A1A]">
                      Total Paid
                    </span>
                    <span className="text-lg sm:text-xl font-bold text-[#1ABC9C]">
                      ${booking ? (booking.totalPrice * 1.1).toFixed(2) : "0.00"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Button
              asChild
              className="h-11 sm:h-12 px-6 sm:px-8 bg-[#4461F2] hover:bg-[#3651E2] text-white font-semibold text-sm sm:text-base"
            >
              <Link to="/">Back to Home</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 sm:h-12 px-6 sm:px-8 border-[#4461F2] text-[#4461F2] hover:bg-[#4461F2] hover:text-white text-sm sm:text-base"
            >
              <Link to="/bookings">View My Bookings</Link>
            </Button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 sm:mt-10 lg:mt-12 p-4 sm:p-6 bg-white rounded-2xl border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-base sm:text-lg font-semibold text-[#1A1A1A] mb-2 sm:mb-3">
              What's Next?
            </h3>
            <div className="text-left space-y-2 sm:space-y-3">
              <div className="flex gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#1ABC9C] rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
                </div>
                <p className="text-sm sm:text-base text-[#B0B0B0]">
                  We'll review your payment within 24 hours
                </p>
              </div>
              <div className="flex gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#1ABC9C] rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
                </div>
                <p className="text-sm sm:text-base text-[#B0B0B0]">
                  You'll receive a confirmation email with your booking details
                </p>
              </div>
              <div className="flex gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#1ABC9C] rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
                </div>
                <p className="text-sm sm:text-base text-[#B0B0B0]">
                  Check-in instructions will be sent 24 hours before your
                  arrival
                </p>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="text-center px-4">
            <p className="text-sm sm:text-base text-[#B0B0B0] mb-2">Need help with your booking?</p>
            <Button
              variant="link"
              className="text-[#4461F2] hover:text-[#3651E2] p-0 text-sm sm:text-base"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
