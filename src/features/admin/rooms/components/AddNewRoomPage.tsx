import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { adminApi } from "@/features/admin/api/adminApi";
import { getErrorMessage } from "@/lib/api/axios";
import { toast } from "sonner";
import type { Facility } from "@/types";

interface RoomFormData {
  roomNumber: string;
  price: string;
  capacity: string;
  discount: string;
  images: File[];
  facilities: string[];
}

export default function AddNewRoomPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState<RoomFormData>({
    roomNumber: "",
    price: "",
    capacity: "",
    discount: "0",
    images: [],
    facilities: [],
  });

  const [dragActive, setDragActive] = useState(false);

  // Fetch facilities
  const { data: facilitiesData } = useQuery({
    queryKey: ["admin", "facilities"],
    queryFn: () => adminApi.getAllFacilities({ page: 1, size: 1000 }),
  });

  const facilities: Facility[] = facilitiesData?.data?.facilities || [];

  const createRoomMutation = useMutation({
    mutationFn: adminApi.createRoom,
    onSuccess: () => {
      toast.success("Room created successfully!");
      queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
      navigate("/admin/rooms");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const handleInputChange = (field: keyof RoomFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFacilityToggle = (facilityId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      facilities: checked
        ? [...prev.facilities, facilityId]
        : prev.facilities.filter((id) => id !== facilityId),
    }));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/"),
    );

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.roomNumber.trim()) {
      toast.error("Room number is required");
      return;
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast.error("Valid price is required");
      return;
    }
    if (!formData.capacity || parseInt(formData.capacity) <= 0) {
      toast.error("Valid capacity is required");
      return;
    }
    if (formData.images.length === 0) {
      toast.error("At least one image is required");
      return;
    }

    createRoomMutation.mutate({
      roomNumber: formData.roomNumber,
      price: parseFloat(formData.price),
      capacity: parseInt(formData.capacity),
      discount: parseFloat(formData.discount),
      images: formData.images,
      facilities: formData.facilities,
    });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/admin/rooms")}
          className="flex items-center gap-2 text-[#B0B0B0] hover:text-[#152C5B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Rooms
        </Button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#152C5B] mb-2">Add New Room</h1>
        <p className="text-[#B0B0B0]">
          Create a new room with images and facilities
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white rounded-xl border-2 border-[#F0F0F0] p-6">
          <h2 className="text-xl font-semibold text-[#152C5B] mb-6">
            Basic Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Room Number <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                placeholder="e.g., 101, A-201"
                className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 text-[#152C5B] placeholder:text-[#B0B0B0] focus:border-[#4461F2] focus:bg-white transition-all duration-200"
                value={formData.roomNumber}
                onChange={(e) =>
                  handleInputChange("roomNumber", e.target.value)
                }
                required
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Price per Night <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="e.g., 150.00"
                  className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl pl-8 pr-4 text-[#152C5B] placeholder:text-[#B0B0B0] focus:border-[#4461F2] focus:bg-white transition-all duration-200"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  required
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#B0B0B0] font-semibold">
                  $
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Capacity <span className="text-red-500">*</span>
              </label>
              <Input
                type="number"
                min="1"
                placeholder="e.g., 2, 4"
                className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 text-[#152C5B] placeholder:text-[#B0B0B0] focus:border-[#4461F2] focus:bg-white transition-all duration-200"
                value={formData.capacity}
                onChange={(e) => handleInputChange("capacity", e.target.value)}
                required
              />
              <p className="text-xs text-[#B0B0B0]">Maximum number of guests</p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-[#152C5B] block">
                Discount (%)
              </label>
              <Select
                value={formData.discount}
                onValueChange={(value) => handleInputChange("discount", value)}
              >
                <SelectTrigger className="h-12 bg-[#F8F9FA] border-2 border-[#E9ECEF] rounded-xl px-4 text-[#152C5B] focus:border-[#4461F2] focus:bg-white transition-all duration-200">
                  <SelectValue placeholder="Select discount" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">No Discount (0%)</SelectItem>
                  <SelectItem value="5">5% Off</SelectItem>
                  <SelectItem value="10">10% Off</SelectItem>
                  <SelectItem value="15">15% Off</SelectItem>
                  <SelectItem value="20">20% Off</SelectItem>
                  <SelectItem value="25">25% Off</SelectItem>
                  <SelectItem value="30">30% Off</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="bg-white rounded-xl border-2 border-[#F0F0F0] p-6">
          <h2 className="text-xl font-semibold text-[#152C5B] mb-6">
            Room Images
          </h2>

          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
              dragActive
                ? "border-[#4461F2] bg-blue-50"
                : "border-[#E9ECEF] hover:border-[#4461F2] hover:bg-gray-50"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#4461F2]/10 flex items-center justify-center">
                <Upload className="h-8 w-8 text-[#4461F2]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#152C5B] mb-2">
                  Drag & Drop or Choose Room Images to Upload
                </h3>
                <p className="text-[#B0B0B0] mb-4">
                  Upload multiple images (JPG, PNG, WebP) - First image will be
                  the main image
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button
                    type="button"
                    variant="outline"
                    className="cursor-pointer"
                    asChild
                  >
                    <span>Choose Images</span>
                  </Button>
                </label>
              </div>
            </div>
          </div>

          {/* Image Preview */}
          {formData.images.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[#152C5B] mb-3">
                Selected Images ({formData.images.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {formData.images.map((file, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border-2 border-[#E9ECEF]"
                    />
                    {index === 0 && (
                      <div className="absolute top-2 left-2 bg-[#4461F2] text-white text-xs px-2 py-1 rounded">
                        Main
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Facilities */}
        <div className="bg-white rounded-xl border-2 border-[#F0F0F0] p-6">
          <h2 className="text-xl font-semibold text-[#152C5B] mb-6">
            Room Facilities
          </h2>

          {facilities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {facilities.map((facility) => (
                <div key={facility._id} className="flex items-center space-x-3">
                  <Checkbox
                    id={facility._id}
                    checked={formData.facilities.includes(facility._id)}
                    onCheckedChange={(checked) =>
                      handleFacilityToggle(facility._id, !!checked)
                    }
                  />
                  <label
                    htmlFor={facility._id}
                    className="text-sm font-medium text-[#152C5B] cursor-pointer"
                  >
                    {facility.name}
                  </label>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#B0B0B0] text-center py-8">
              No facilities available. Create facilities first to assign them to
              rooms.
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-6">
          <Button
            type="button"
            variant="outline"
            className="flex-1 h-12 border-2 border-[#E9ECEF] text-[#6C757D] hover:bg-[#F8F9FA] hover:border-[#DEE2E6] rounded-xl font-medium transition-all duration-200"
            onClick={() => navigate("/admin/rooms")}
            disabled={createRoomMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1 h-12 bg-gradient-to-r from-[#4461F2] to-[#3651E2] hover:from-[#3651E2] hover:to-[#2541D2] text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
            disabled={createRoomMutation.isPending}
          >
            {createRoomMutation.isPending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Creating Room...
              </div>
            ) : (
              "Create Room"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
