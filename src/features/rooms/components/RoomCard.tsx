import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import type { Room } from "@/types";
import { Button } from "@/components/ui/button";

interface RoomCardProps {
  room: Room;
  showPopularBadge?: boolean;
  onFavoriteToggle?: (roomId: string) => void;
  isFavorite?: boolean;
}

export function RoomCard({
  room,
  showPopularBadge,
  onFavoriteToggle,
  isFavorite,
}: RoomCardProps) {
  // Add null checks for room data
  if (!room) {
    return null;
  }

  const finalPrice =
    room.discount > 0
      ? room.price - (room.price * room.discount) / 100
      : room.price;

  return (
    <Link to={`/rooms/${room._id || ''}`} className="group block">
      <div className="relative overflow-hidden rounded-lg">
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden rounded-lg">
          <img
            src={room.images?.[0] || "/placeholder-room.jpg"}
            alt={room.roomNumber || "Room"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Popular Choice Badge */}
        {showPopularBadge && (
          <div className="absolute top-4 left-4 bg-[#FF385C] text-white px-3 py-1 rounded-full text-sm font-medium">
            Popular Choice
          </div>
        )}

        {/* Discount Badge */}
        {room.discount && room.discount > 0 && (
          <div className="absolute top-4 right-4 bg-[#FF385C] text-white px-3 py-1 rounded-full text-sm font-medium">
            {room.discount}% Off
          </div>
        )}

        {/* Favorite Button */}
        {onFavoriteToggle && room._id && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute bottom-4 right-4 bg-white/90 hover:bg-white rounded-full h-10 w-10"
            onClick={(e) => {
              e.preventDefault();
              onFavoriteToggle(room._id);
            }}
          >
            <Heart
              className={`h-5 w-5 ${isFavorite ? "fill-[#FF385C] text-[#FF385C]" : "text-gray-600"}`}
            />
          </Button>
        )}
      </div>

      {/* Content */}
      <div className="mt-3">
        <h3 className="font-semibold text-lg text-[#1A1A1A] group-hover:text-[#4461F2] transition-colors">
          {room.roomNumber || "Room"}
        </h3>

        {/* Price */}
        <div className="mt-2 flex items-baseline gap-2">
          {room.discount && room.discount > 0 ? (
            <>
              <span className="text-xl font-bold text-[#4461F2]">
                ${finalPrice.toFixed(2)}
              </span>
              <span className="text-sm text-[#B0B0B0] line-through">
                ${(room.price || 0).toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-xl font-bold text-[#4461F2]">
              ${(room.price || 0).toFixed(2)}
            </span>
          )}
          <span className="text-sm text-[#B0B0B0]">/ night</span>
        </div>

        {/* Capacity */}
        <p className="text-sm text-[#B0B0B0] mt-1">
          Capacity: {room.capacity || 1} {(room.capacity || 1) === 1 ? "guest" : "guests"}
        </p>
      </div>
    </Link>
  );
}
