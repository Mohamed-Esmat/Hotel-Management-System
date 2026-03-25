import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/features/rooms/components/PropertyCard";
import { useFavorites } from "@/hooks/useFavorites";
import type { Room } from "@/types";

export default function FavoritesPage() {
  const [selectedRooms, setSelectedRooms] = useState<string[]>([]);

  // Use the favorites hook
  const { favoriteRooms, isLoading, toggleFavorite } = useFavorites();

  const handleFavoriteToggle = (roomId: string) => {
    toggleFavorite(roomId);
  };

  const handleSelectRoom = (roomId: string) => {
    setSelectedRooms(prev =>
      prev.includes(roomId)
        ? prev.filter(id => id !== roomId)
        : [...prev, roomId]
    );
  };

  const handleRemoveSelected = () => {
    selectedRooms.forEach(roomId => {
      toggleFavorite(roomId);
    });
    setSelectedRooms([]);
  };

  const handleSelectAll = () => {
    if (selectedRooms.length === favoriteRooms.length) {
      setSelectedRooms([]);
    } else {
      setSelectedRooms(favoriteRooms.map((room: Room) => room._id));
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
            <span className="text-[#1A1A1A] font-medium">Favorites</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-3 sm:mb-4">
            Your Favorites
          </h1>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-[#1A1A1A]">Your Rooms</h2>
              <p className="text-sm sm:text-base text-[#B0B0B0]">
                {favoriteRooms.length} room{favoriteRooms.length !== 1 ? 's' : ''} saved
              </p>
            </div>

            {favoriteRooms.length > 0 && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-4">
                <Button
                  variant="outline"
                  onClick={handleSelectAll}
                  className="border-gray-300 text-[#1A1A1A] text-sm sm:text-base h-9 sm:h-10"
                >
                  {selectedRooms.length === favoriteRooms.length ? 'Deselect All' : 'Select All'}
                </Button>

                {selectedRooms.length > 0 && (
                  <Button
                    onClick={handleRemoveSelected}
                    variant="destructive"
                    className="bg-[#FF385C] hover:bg-[#E73147] text-sm sm:text-base h-9 sm:h-10"
                  >
                    <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                    <span className="hidden sm:inline">Remove Selected ({selectedRooms.length})</span>
                    <span className="sm:hidden">Remove ({selectedRooms.length})</span>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 sm:h-80 bg-white rounded-xl animate-pulse" />
            ))}
          </div>
        ) : favoriteRooms.length === 0 ? (
          <div className="text-center py-12 sm:py-16 lg:py-20">
            <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-[#F7F7F7] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Heart className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-[#B0B0B0]" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-3 sm:mb-4">
              No favorites yet
            </h3>
            <p className="text-base sm:text-lg text-[#B0B0B0] mb-6 sm:mb-8 max-w-md mx-auto px-4">
              Start exploring and save your favorite rooms to see them here
            </p>
            <Button asChild className="bg-[#4461F2] hover:bg-[#3651E2] px-6 sm:px-8 h-10 sm:h-11 text-sm sm:text-base">
              <Link to="/rooms">Explore Rooms</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Favorites Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {favoriteRooms.map((room: Room) => (
                <div key={room._id} className="relative">
                  {/* Selection Heart - Enhanced for mobile */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
                    <button
                      onClick={() => handleSelectRoom(room._id)}
                      className="p-2 sm:p-1.5 rounded-full bg-white/90 hover:bg-white transition-all duration-200 shadow-sm hover:shadow-md touch-manipulation"
                      style={{ WebkitTapHighlightColor: 'transparent' }}
                    >
                      <Heart
                        className={`w-5 h-5 sm:w-4 sm:h-4 transition-all duration-200 ${
                          selectedRooms.includes(room._id)
                            ? 'fill-none text-gray-600 hover:text-gray-500'
                            : 'fill-[#FF385C] text-[#FF385C]'
                        }`}
                      />
                    </button>
                  </div>

                  <PropertyCard
                    room={room}
                    variant="default"
                    onFavoriteToggle={handleFavoriteToggle}
                    isFavorite={true}
                  />
                </div>
              ))}
            </div>

            {/* Pagination */}
            {favoriteRooms.length > 12 && (
              <div className="flex justify-center items-center space-x-1 sm:space-x-2 mt-8 sm:mt-10 lg:mt-12 overflow-x-auto pb-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2] text-xs sm:text-sm min-w-[70px] sm:min-w-[80px]"
                >
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </Button>

                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Button
                    variant="default"
                    size="sm"
                    className="bg-[#4461F2] text-white border-[#4461F2] w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm"
                  >
                    1
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2] w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm"
                  >
                    2
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2] w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm"
                  >
                    3
                  </Button>

                  <span className="text-[#B0B0B0] px-1 sm:px-2 text-xs sm:text-sm">...</span>

                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2] w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm"
                  >
                    10
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2] text-xs sm:text-sm min-w-[60px] sm:min-w-[70px]"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}

        {/* Additional Actions */}
        {favoriteRooms.length > 0 && (
          <div className="mt-8 sm:mt-10 lg:mt-12 text-center">
            <p className="text-sm sm:text-base text-[#B0B0B0] mb-3 sm:mb-4">
              Looking for more great places to stay?
            </p>
            <Button
              asChild
              variant="outline"
              className="border-[#4461F2] text-[#4461F2] hover:bg-[#4461F2] hover:text-white h-9 sm:h-10 px-4 sm:px-6 text-sm sm:text-base"
            >
              <Link to="/rooms">
                <Filter className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                Browse More Rooms
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
