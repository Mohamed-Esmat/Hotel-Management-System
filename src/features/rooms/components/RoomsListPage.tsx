import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { Calendar, Users, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PropertyCard } from "./PropertyCard";
import { roomsApi } from "../api/roomsApi";
import { useFavorites } from "@/hooks/useFavorites";
import type { RoomFilterParams } from "@/types";

export default function RoomsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Favorites functionality
  const { toggleFavorite, isFavorite } = useFavorites();

  // Filter state
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [capacity, setCapacity] = useState(Number(searchParams.get("capacity")) || 1);
  const [sortBy, setSortBy] = useState("price");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch rooms with filters
  const filterParams: RoomFilterParams = {
    page: currentPage,
    size: 12,
    startDate: checkIn || undefined,
    endDate: checkOut || undefined,
    capacity: capacity || undefined,
  };

  const { data: roomsData, isLoading, error } = useQuery({
    queryKey: ["rooms", "list", filterParams],
    queryFn: () => roomsApi.getAvailableRooms(filterParams),
  });

  const rooms = roomsData?.data?.rooms || [];
  const totalCount = roomsData?.data?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / 12);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (capacity > 1) params.set("capacity", capacity.toString());
    setSearchParams(params);
  }, [checkIn, checkOut, capacity, setSearchParams]);

  const handleFilterApply = () => {
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate pagination numbers
  const getPaginationNumbers = () => {
    const numbers = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        numbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        numbers.push(1, 2, 3, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        numbers.push(1, '...', totalPages - 2, totalPages - 1, totalPages);
      } else {
        numbers.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return numbers;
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
            <span className="text-[#1A1A1A] font-medium">Explore</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-4">
            Explore ALL Rooms
          </h1>
          <p className="text-lg text-[#B0B0B0]">
            Discover your perfect stay from our curated collection of properties
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-[#4461F2]" />
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1A1A1A] flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#4461F2]" />
                Check In Date
              </label>
              <Input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="h-12 bg-[#F7F7F7] border-0 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1A1A1A] flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#4461F2]" />
                Check Out Date
              </label>
              <Input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="h-12 bg-[#F7F7F7] border-0 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1A1A1A] flex items-center gap-2">
                <Users className="h-4 w-4 text-[#4461F2]" />
                Capacity
              </label>
              <Input
                type="number"
                min="1"
                max="20"
                value={capacity}
                onChange={(e) => setCapacity(parseInt(e.target.value) || 1)}
                className="h-12 bg-[#F7F7F7] border-0 rounded-lg"
                placeholder="Guests"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1A1A1A]">
                Sort By
              </label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-12 bg-[#F7F7F7] border-0 rounded-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price">Price (Low to High)</SelectItem>
                  <SelectItem value="price_desc">Price (High to Low)</SelectItem>
                  <SelectItem value="capacity">Capacity</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleFilterApply}
                className="h-12 w-full bg-[#4461F2] hover:bg-[#3651E2] text-white rounded-lg font-semibold"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-80 bg-white rounded-xl animate-pulse" />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-lg text-[#B0B0B0]">
              Sorry, we couldn't load the rooms. Please try again later.
            </p>
          </div>
        ) : (
          <>
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-lg text-[#1A1A1A]">
                <span className="font-semibold">{totalCount}</span> rooms found
                {(checkIn || checkOut || capacity > 1) && (
                  <span className="text-[#B0B0B0] ml-2">
                    with your filters
                  </span>
                )}
              </p>
            </div>

            {/* Rooms Grid */}
            {rooms.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-[#F7F7F7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="h-8 w-8 text-[#B0B0B0]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">
                  No rooms found
                </h3>
                <p className="text-[#B0B0B0] mb-6">
                  Try adjusting your filters or search criteria
                </p>
                <Button
                  onClick={() => {
                    setCheckIn("");
                    setCheckOut("");
                    setCapacity(1);
                    setCurrentPage(1);
                  }}
                  variant="outline"
                  className="border-[#4461F2] text-[#4461F2] hover:bg-[#4461F2] hover:text-white"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room, index) => (
                  <PropertyCard
                    key={room._id}
                    room={room}
                    variant="default"
                    showPopularBadge={index < 3}
                    onFavoriteToggle={toggleFavorite}
                    isFavorite={isFavorite(room._id)}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-12">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2]"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>

                {getPaginationNumbers().map((pageNum, index) => (
                  <Button
                    key={index}
                    variant={pageNum === currentPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => typeof pageNum === 'number' ? handlePageChange(pageNum) : undefined}
                    disabled={pageNum === '...'}
                    className={
                      pageNum === '...'
                        ? "border-gray-300 text-[#B0B0B0] cursor-default"
                        : pageNum === currentPage
                        ? "bg-[#4461F2] text-white border-[#4461F2]"
                        : "border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2]"
                    }
                  >
                    {pageNum}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="border-gray-300 text-[#1A1A1A] hover:bg-[#4461F2] hover:text-white hover:border-[#4461F2]"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
