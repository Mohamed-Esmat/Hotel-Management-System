import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import type { Room } from "@/types";
import { Button } from "@/components/ui/button";
import { imageUtils } from "@/lib/utils/imageUtils";

interface PropertyCardProps {
  room: Room;
  variant?: "default" | "popular" | "ads" | "featured";
  showPopularBadge?: boolean;
  onFavoriteToggle?: (roomId: string) => void;
  isFavorite?: boolean;
  discount?: number;
  size?: "small" | "large";
}

// Location names for variety
const locations = [
  "Bandung, Indonesia",
  "Malang, Indonesia",
  "Yogyakarta, Indonesia",
  "Bali, Indonesia",
  "Jakarta, Indonesia",
  "Medan, Indonesia",
];

export function PropertyCard({
  room,
  variant = "default",
  showPopularBadge,
  onFavoriteToggle,
  isFavorite,
  discount,
  size = "small",
}: PropertyCardProps) {
  if (!room) {
    return null;
  }

  const finalPrice =
    room.discount > 0
      ? room.price - (room.price * room.discount) / 100
      : room.price;

  const roomImage = imageUtils.getBestImage(room);

  // Get a consistent location based on room ID
  const locationIndex = room._id ? room._id.charCodeAt(room._id.length - 1) % locations.length : 0;
  const location = locations[locationIndex];

  // Card height based on size - responsive
  const cardHeight = size === "large"
    ? "h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]"
    : "h-[180px] sm:h-[200px] lg:h-[220px]";

  // Featured card (large, spans 2 rows)
  if (variant === "featured" || size === "large") {
    return (
      <Link to={`/rooms/${room._id || ""}`} className="group block h-full">
        <div className={`relative rounded-2xl overflow-hidden ${cardHeight} shadow-md hover:shadow-xl transition-shadow`}>
          {/* Full Background Image */}
          <img
            src={roomImage}
            alt={room.roomNumber || "Room"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.src = imageUtils.getPlaceholderImage(room);
            }}
          />

          {/* Price Badge - Top Right */}
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-[#FF385C] text-white px-2 sm:px-3 py-1 rounded-md text-xs font-medium">
            ${finalPrice.toFixed(0)} <span className="font-normal opacity-90 hidden sm:inline">per night</span>
          </div>

          {/* Popular Choice Badge */}
          {showPopularBadge && (
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-[#FF385C] text-white px-2 sm:px-3 py-1 rounded-md text-xs font-medium">
              <span className="hidden sm:inline">Popular Choice</span>
              <span className="sm:hidden">Popular</span>
            </div>
          )}

          {/* Gradient Overlay at Bottom */}
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-32 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

          {/* Text Overlay at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
            <h3 className="font-medium text-lg sm:text-xl text-white mb-1">
              {room.roomNumber || "Room"}
            </h3>
            <p className="text-xs sm:text-sm text-white/80">
              {location}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  // Popular/Default cards - Figma style with image overlay
  if (variant === "popular" || variant === "default") {
    return (
      <Link to={`/rooms/${room._id || ""}`} className="group block">
        <div className={`relative rounded-2xl overflow-hidden ${cardHeight} shadow-md hover:shadow-xl transition-shadow`}>
          {/* Full Background Image */}
          <img
            src={roomImage}
            alt={room.roomNumber || "Room"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.src = imageUtils.getPlaceholderImage(room);
            }}
          />

          {/* Price Badge - Top Right */}
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-[#FF385C] text-white px-2 sm:px-3 py-1 rounded-md text-xs font-medium">
            ${finalPrice.toFixed(0)} <span className="font-normal opacity-90 hidden sm:inline">per night</span>
          </div>

          {/* Popular Choice Badge - Top Left */}
          {showPopularBadge && (
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-[#FF385C] text-white px-2 sm:px-3 py-1 rounded-md text-xs font-medium">
              <span className="hidden sm:inline">Popular Choice</span>
              <span className="sm:hidden">Popular</span>
            </div>
          )}

          {/* Favorite Button */}
          {onFavoriteToggle && room._id && (
            <Button
              variant="ghost"
              size="icon"
              className={`absolute top-2 sm:top-3 ${showPopularBadge ? 'right-2 sm:right-3' : 'left-2 sm:left-3'} bg-white/90 hover:bg-white rounded-full h-7 w-7 sm:h-8 sm:w-8`}
              onClick={(e) => {
                e.preventDefault();
                onFavoriteToggle(room._id);
              }}
            >
              <Heart
                className={`h-3 w-3 sm:h-4 sm:w-4 ${isFavorite ? "fill-[#FF385C] text-[#FF385C]" : "text-gray-600"}`}
              />
            </Button>
          )}

          {/* Gradient Overlay at Bottom */}
          <div className="absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

          {/* Text Overlay at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
            <h3 className="font-medium text-sm sm:text-base text-white mb-0.5">
              {room.roomNumber || "Room"}
            </h3>
            <p className="text-xs text-white/80">
              {location}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  // Ads cards with discount badges - Figma style
  if (variant === "ads") {
    const discountValue = discount || room.discount || 20;
    return (
      <Link to={`/rooms/${room._id || ""}`} className="group block">
        <div className={`relative rounded-2xl overflow-hidden ${cardHeight} shadow-md hover:shadow-xl transition-shadow`}>
          {/* Full Background Image */}
          <img
            src={roomImage}
            alt={room.roomNumber || "Room"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.src = imageUtils.getPlaceholderImage(room);
            }}
          />

          {/* Discount Badge - Top Right */}
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-[#FF385C] text-white px-2 sm:px-3 py-1 rounded-md text-xs font-semibold">
            {discountValue}% Off
          </div>

          {/* Gradient Overlay at Bottom */}
          <div className="absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

          {/* Text Overlay at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
            <h3 className="font-medium text-sm sm:text-base text-white mb-0.5">
              {room.roomNumber || "Room"}
            </h3>
            <p className="text-xs text-white/80">
              {location}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  // Fallback
  return null;
}
