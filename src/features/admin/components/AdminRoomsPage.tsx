import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Search, Plus, Eye, Edit, Trash2, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { adminApi } from "../api/adminApi";
import { imageUtils } from "@/lib/utils/imageUtils";
import { toast } from "sonner";
import type { Room } from "@/types";

export default function AdminRoomsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [selectedFacility, setSelectedFacility] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const queryClient = useQueryClient();

  // Fetch rooms
  const { data: roomsData, isLoading } = useQuery({
    queryKey: [
      "admin",
      "rooms",
      currentPage,
      searchQuery,
      selectedTag,
      selectedFacility,
    ],
    queryFn: () => adminApi.getAllRooms({ page: currentPage, size: 10 }),
  });

  // Delete room mutation
  const deleteRoomMutation = useMutation({
    mutationFn: (roomId: string) => adminApi.deleteRoom(roomId),
    onSuccess: () => {
      toast.success("Room deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
    },
    onError: () => {
      toast.error("Failed to delete room");
    },
  });

  const rooms = roomsData?.data?.rooms || [];
  const totalCount = roomsData?.data?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / 10);

  const handleDeleteRoom = (roomId: string) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      deleteRoomMutation.mutate(roomId);
    }
  };

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.roomNumber
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#152C5B]">
            Rooms Table Details
          </h1>
          <p className="text-[#B0B0B0] mt-1">You can check all details</p>
        </div>

        <Button asChild className="bg-[#4461F2] hover:bg-[#3651E2] text-white">
          <Link to="/admin/rooms/new">
            <Plus className="h-4 w-4 mr-2" />
            Add New Room
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-[#4461F2]" />
          <h2 className="text-lg font-semibold text-[#152C5B]">Filters</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#152C5B] mb-2">
              Search by Number
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B0B0B0]" />
              <Input
                placeholder="Room number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-[#F7F7F7] border-none rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#152C5B] mb-2">
              Tag
            </label>
            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger className="bg-[#F7F7F7] border-none rounded-lg">
                <SelectValue placeholder="Select tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tags</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="featured">Featured</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#152C5B] mb-2">
              Facilities
            </label>
            <Select
              value={selectedFacility}
              onValueChange={setSelectedFacility}
            >
              <SelectTrigger className="bg-[#F7F7F7] border-none rounded-lg">
                <SelectValue placeholder="Select facility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Facilities</SelectItem>
                <SelectItem value="wifi">WiFi</SelectItem>
                <SelectItem value="ac">Air Conditioning</SelectItem>
                <SelectItem value="tv">Television</SelectItem>
                <SelectItem value="parking">Parking</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("all");
                setSelectedFacility("all");
              }}
              variant="outline"
              className="w-full"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-200">
              <TableHead className="font-semibold text-[#152C5B]">
                Room Number
              </TableHead>
              <TableHead className="font-semibold text-[#152C5B]">
                Image
              </TableHead>
              <TableHead className="font-semibold text-[#152C5B]">
                Price
              </TableHead>
              <TableHead className="font-semibold text-[#152C5B]">
                Discount
              </TableHead>
              <TableHead className="font-semibold text-[#152C5B]">
                Capacity
              </TableHead>
              <TableHead className="font-semibold text-[#152C5B]">
                Category
              </TableHead>
              <TableHead className="font-semibold text-[#152C5B] text-center">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                  <TableCell>
                    <div className="h-12 w-16 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                  <TableCell>
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                  <TableCell>
                    <div className="h-8 bg-gray-200 rounded animate-pulse" />
                  </TableCell>
                </TableRow>
              ))
            ) : filteredRooms.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12">
                  <div className="text-[#B0B0B0]">
                    <p className="text-lg mb-2">No rooms found</p>
                    <p className="text-sm">
                      Try adjusting your search criteria
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredRooms.map((room: Room) => (
                <TableRow
                  key={room._id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <TableCell className="font-medium text-[#152C5B]">
                    {room.roomNumber}
                  </TableCell>
                  <TableCell>
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={imageUtils.getBestImage(room)}
                        alt={room.roomNumber}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src =
                            imageUtils.getPlaceholderImage(room);
                        }}
                      />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-[#4461F2]">
                    ${room.price.toFixed(0)}
                  </TableCell>
                  <TableCell>
                    {room.discount > 0 ? (
                      <Badge className="bg-[#FFE8E8] text-[#FF385C] hover:bg-[#FFE8E8]">
                        {room.discount}% Off
                      </Badge>
                    ) : (
                      <span className="text-[#B0B0B0]">No discount</span>
                    )}
                  </TableCell>
                  <TableCell className="text-[#152C5B]">
                    {room.capacity} guest{room.capacity !== 1 ? "s" : ""}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-[#E8F5E9] text-[#1ABC9C] hover:bg-[#E8F5E9]">
                      Standard
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <Link to={`/rooms/${room._id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>

                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <Link to={`/admin/rooms/${room._id}/edit`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteRoom(room._id)}
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                        disabled={deleteRoomMutation.isPending}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <div className="text-sm text-[#B0B0B0]">
              Showing {(currentPage - 1) * 10 + 1} to{" "}
              {Math.min(currentPage * 10, totalCount)} of {totalCount}{" "}
              results
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNumber = i + 1;
                return (
                  <Button
                    key={pageNumber}
                    variant={
                      pageNumber === currentPage ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setCurrentPage(pageNumber)}
                    className={
                      pageNumber === currentPage
                        ? "bg-[#4461F2] text-white"
                        : ""
                    }
                  >
                    {pageNumber}
                  </Button>
                );
              })}

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
