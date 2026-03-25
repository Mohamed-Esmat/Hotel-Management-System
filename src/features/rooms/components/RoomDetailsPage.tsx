import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  Calendar, Users, Heart, Star, Wifi, Wind,
  Tv, Refrigerator, MapPin, ChevronLeft, ChevronRight,
  BedDouble, Bath, Home, UtensilsCrossed
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { roomsApi } from "../api/roomsApi";
import { bookingsApi } from "@/features/bookings/api/bookingsApi";
import { useFavorites } from "@/hooks/useFavorites";
import { imageUtils } from "@/lib/utils/imageUtils";
import { toast } from "sonner";
import type { Room } from "@/types";

export default function RoomDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [capacity, setCapacity] = useState(1);
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [comment, setComment] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Favorites functionality
  const { isFavorite, toggleFavorite } = useFavorites();

  // Fetch room details
  const { data: roomData, isLoading, error } = useQuery({
    queryKey: ["room", id],
    queryFn: () => roomsApi.getRoomDetails(id!),
    enabled: !!id,
  });

  // Create booking mutation
  const createBookingMutation = useMutation({
    mutationFn: bookingsApi.createBooking,
    onSuccess: (response) => {
      const bookingId = response.data.booking._id;
      // Navigate to payment page with booking ID
      navigate(`/booking/${id}/payment?bookingId=${bookingId}`);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to create booking. Please try again.");
    },
  });

  const room: Room | null = roomData?.data?.room || null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFBFC]">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-48 mb-6"></div>
            <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
            <div className="h-96 bg-gray-200 rounded-xl mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-32 bg-gray-200 rounded"></div>
                <div className="h-48 bg-gray-200 rounded"></div>
              </div>
              <div className="h-80 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Room Not Found</h2>
          <p className="text-[#B0B0B0] mb-6">
            Sorry, we couldn't find the room you're looking for.
          </p>
          <Button asChild className="bg-[#4461F2] hover:bg-[#3651E2]">
            <Link to="/rooms">Browse All Rooms</Link>
          </Button>
        </div>
      </div>
    );
  }

  const gallery = imageUtils.getRoomGallery(room);
  const finalPrice = room.discount > 0
    ? room.price - (room.price * room.discount) / 100
    : room.price;

  const calculateTotal = () => {
    if (!checkIn || !checkOut) return 0;

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);
    const nights = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

    return nights > 0 ? nights * finalPrice : 0;
  };

  const totalPrice = calculateTotal();
  const nights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleBooking = () => {
    if (checkIn && checkOut && capacity && room) {
      // Create booking on server
      createBookingMutation.mutate({
        startDate: checkIn,
        endDate: checkOut,
        room: room._id,
        totalPrice: totalPrice
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 max-w-7xl">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-[#B0B0B0] hover:text-[#4461F2] transition-colors">
              Home
            </Link>
            <span className="text-[#B0B0B0]">/</span>
            <span className="text-[#1A1A1A] font-medium">Room Details</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-4 py-4 sm:py-6 lg:py-8 max-w-7xl">
        {/* Room Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 sm:gap-0 mb-6 lg:mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-2">
              {room.roomNumber}
            </h1>
            <div className="flex items-center gap-2 text-[#B0B0B0]">
              <MapPin className="h-4 w-4" />
              <span className="text-sm sm:text-base">Jakarta, Indonesia</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => room?._id && toggleFavorite(room._id)}
            className="rounded-full border-gray-300 self-start sm:self-auto"
          >
            <Heart className={`h-5 w-5 ${room?._id && isFavorite(room._id) ? "fill-[#FF385C] text-[#FF385C]" : "text-gray-600"}`} />
          </Button>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 sm:gap-4 mb-6 lg:mb-8">
          {/* Main Image */}
          <div className="lg:col-span-2 relative">
            <div className="aspect-[4/3] overflow-hidden rounded-xl lg:rounded-2xl">
              <img
                src={gallery[currentImageIndex]}
                alt={room.roomNumber}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = imageUtils.getPlaceholderImage(room);
                }}
              />
            </div>
            {gallery.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full h-8 w-8 sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full h-8 w-8 sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Thumbnail Images - Hidden on mobile */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              {gallery.slice(1, 3).map((image, index) => (
                <div
                  key={index + 1}
                  className="aspect-[4/3] overflow-hidden rounded-xl cursor-pointer"
                  onClick={() => setCurrentImageIndex(index + 1)}
                >
                  <img
                    src={image}
                    alt={`${room.roomNumber} ${index + 2}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = imageUtils.getPlaceholderImage(room);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4">
                About this room
              </h2>
              <p className="text-[#1A1A1A] leading-relaxed text-sm sm:text-base">
                Experience comfort and luxury in this beautifully designed room. Perfect for families and groups,
                this accommodation offers all the amenities you need for a memorable stay. Located in the heart of the city,
                you'll have easy access to local attractions, restaurants, and shopping centers.
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4 lg:mb-6">
                Room amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <BedDouble className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">Bedrooms</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">2 rooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <Home className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">Living room</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">1 room</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <Bath className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">Bathroom</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">2 rooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <UtensilsCrossed className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">Dining room</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">1 room</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <Wifi className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">Wifi</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">High speed</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <Wind className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">AC</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">Climate control</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <Refrigerator className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm sm:text-base">Refrigerator</p>
                    <p className="text-xs sm:text-sm text-[#B0B0B0]">Full size</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-gray-100">
                  <Tv className="h-5 w-5 sm:h-6 sm:w-6 text-[#4461F2] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#1A1A1A]">Television</p>
                    <p className="text-sm text-[#B0B0B0]">Smart TV</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews & Comments */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
              {/* Rate & Message */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-100">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A] mb-4">
                  Rate & Message
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      Rating
                    </label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`h-5 w-5 sm:h-6 sm:w-6 ${
                              star <= rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      Message
                    </label>
                    <Textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your experience..."
                      className="bg-[#F7F7F7] border-0 min-h-[80px] sm:min-h-[100px] text-sm sm:text-base"
                    />
                  </div>
                  <Button className="w-full bg-[#4461F2] hover:bg-[#3651E2] text-sm sm:text-base">
                    Send Message
                  </Button>
                </div>
              </div>

              {/* Add Comment */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-100">
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A] mb-4">
                  Add Your Comment
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      Comment
                    </label>
                    <Textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Write your comment..."
                      className="bg-[#F7F7F7] border-0 min-h-[100px] sm:min-h-[140px] text-sm sm:text-base"
                    />
                  </div>
                  <Button className="w-full bg-[#4461F2] hover:bg-[#3651E2] text-sm sm:text-base">
                    Add Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 lg:sticky lg:top-8">
              <div className="mb-4 sm:mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  {room.discount > 0 ? (
                    <>
                      <span className="text-2xl sm:text-3xl font-bold text-[#4461F2]">
                        ${finalPrice.toFixed(0)}
                      </span>
                      <span className="text-base sm:text-lg text-[#B0B0B0] line-through">
                        ${room.price.toFixed(0)}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl sm:text-3xl font-bold text-[#4461F2]">
                      ${room.price.toFixed(0)}
                    </span>
                  )}
                  <span className="text-[#B0B0B0] text-sm sm:text-base">per night</span>
                </div>
                {room.discount > 0 && (
                  <Badge className="bg-[#FF385C] hover:bg-[#FF385C]">
                    {room.discount}% Off
                  </Badge>
                )}
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      <Calendar className="inline h-4 w-4 mr-1" />
                      Check In Date
                    </label>
                    <Input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="bg-[#F7F7F7] border-0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      <Calendar className="inline h-4 w-4 mr-1" />
                      Check Out Date
                    </label>
                    <Input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="bg-[#F7F7F7] border-0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                      <Users className="inline h-4 w-4 mr-1" />
                      Guests
                    </label>
                    <Input
                      type="number"
                      min="1"
                      max={room.capacity}
                      value={capacity}
                      onChange={(e) => setCapacity(parseInt(e.target.value) || 1)}
                      className="bg-[#F7F7F7] border-0"
                    />
                  </div>
                </div>
              </div>

              {totalPrice > 0 && (
                <div className="space-y-2 p-4 bg-[#F7F7F7] rounded-lg mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#B0B0B0]">
                      ${finalPrice.toFixed(0)} × {nights} night{nights !== 1 ? 's' : ''}
                    </span>
                    <span className="text-[#1A1A1A]">${(finalPrice * nights).toFixed(0)}</span>
                  </div>
                  {room.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1ABC9C]">Discount ({room.discount}%)</span>
                      <span className="text-[#1ABC9C]">
                        -${((room.price - finalPrice) * nights).toFixed(0)}
                      </span>
                    </div>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-[#1A1A1A]">Total</span>
                      <span className="text-[#4461F2]">${totalPrice.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={handleBooking}
                disabled={!checkIn || !checkOut || !capacity || createBookingMutation.isPending}
                className="w-full h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white font-semibold text-base"
              >
                {createBookingMutation.isPending ? "Creating Booking..." : "Continue Book"}
              </Button>

              <p className="text-xs text-[#B0B0B0] text-center mt-4">
                You won't be charged yet
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
