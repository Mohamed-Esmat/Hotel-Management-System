import { useParams, Link, useNavigate } from "react-router-dom";
import { Calendar, MapPin, Clock, CheckCircle, AlertCircle, ArrowLeft, Phone, Mail, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { bookingsApi } from "@/features/bookings/api/bookingsApi";
import { useAuthenticatedQuery } from "@/hooks/useAuthenticatedQuery";

interface Booking {
  _id: string;
  startDate: string;
  endDate: string;
  room: string | { _id: string; roomNumber: string; [key: string]: any }; // Can be Room ID or populated Room object
  totalPrice: number;
  status: string;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export default function BookingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: bookingData, isLoading, error } = useAuthenticatedQuery({
    queryKey: ["booking-details", id],
    queryFn: () => bookingsApi.getBookingDetails(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-64"></div>
            <div className="h-96 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !bookingData?.data?.booking) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">
            Booking Not Found
          </h2>
          <p className="text-[#B0B0B0] mb-6">
            We couldn't find the booking you're looking for.
          </p>
          <Button onClick={() => navigate("/bookings")}>
            Back to My Bookings
          </Button>
        </div>
      </div>
    );
  }

  const booking: Booking = bookingData.data.booking;

  // Calculate nights
  const nights = Math.ceil(
    (new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );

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
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/bookings")}
              className="text-[#4461F2] hover:bg-[#4461F2]/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Bookings
            </Button>
          </div>

          <nav className="flex items-center space-x-2 text-sm mb-4">
            <Link to="/" className="text-[#B0B0B0] hover:text-[#4461F2] transition-colors">
              Home
            </Link>
            <span className="text-[#B0B0B0]">/</span>
            <Link to="/bookings" className="text-[#B0B0B0] hover:text-[#4461F2] transition-colors">
              My Bookings
            </Link>
            <span className="text-[#B0B0B0]">/</span>
            <span className="text-[#1A1A1A] font-medium">Booking Details</span>
          </nav>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#1A1A1A]">Booking Details</h1>
              <p className="text-lg text-[#B0B0B0] mt-2">
                Booking ID: {booking._id}
              </p>
            </div>
            <Badge className={`${getStatusColor(booking.status)} flex items-center gap-2 text-sm px-3 py-1`}>
              {getStatusIcon(booking.status)}
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Room Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-[#4461F2]" />
                  Room Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Room Image Placeholder */}
                  <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center">
                    <span className="text-gray-500">Room Image</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">
                      {typeof booking.room === 'string'
                        ? `Room ${booking.room}`
                        : `Room ${booking.room?.roomNumber || booking.room?._id || 'Unknown'}`
                      }
                    </h3>
                    <p className="text-[#B0B0B0] flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Jakarta, Indonesia
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#4461F2]" />
                  Booking Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-[#B0B0B0] mb-1">Check-in</p>
                      <p className="font-semibold text-[#1A1A1A]">
                        {new Date(booking.startDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#B0B0B0] mb-1">Check-out</p>
                      <p className="font-semibold text-[#1A1A1A]">
                        {new Date(booking.endDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-[#B0B0B0] mb-1">Duration</p>
                      <p className="font-semibold text-[#1A1A1A]">
                        {nights} night{nights !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-[#B0B0B0] mb-1">Booked on</p>
                    <p className="font-medium text-[#1A1A1A]">
                      {new Date(booking.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-[#4461F2]" />
                  Price Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-[#B0B0B0]">Room ({nights} nights)</span>
                    <span className="font-medium">${booking.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#B0B0B0]">Taxes & fees</span>
                    <span className="font-medium">${(booking.totalPrice * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-100 pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-[#1A1A1A]">Total paid</span>
                      <span className="font-bold text-xl text-[#4461F2]">
                        ${(booking.totalPrice * 1.1).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <Button
                    asChild
                    className="w-full bg-[#4461F2] hover:bg-[#3651E2]"
                  >
                    <Link to={`/rooms/${typeof booking.room === 'string' ? booking.room : booking.room?._id}`}>
                      Book This Room Again
                    </Link>
                  </Button>

                  {booking.status.toLowerCase() === 'confirmed' && (
                    <Button
                      variant="outline"
                      className="w-full border-[#4461F2] text-[#4461F2] hover:bg-[#4461F2] hover:text-white"
                    >
                      Contact Support
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#4461F2]" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#4461F2]" />
                    <span>support@staycation.com</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
