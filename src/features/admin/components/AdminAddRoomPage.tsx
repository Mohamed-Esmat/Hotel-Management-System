import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Upload, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { adminApi } from "../api/adminApi";

export default function AdminAddRoomPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Form state
  const [roomNumber, setRoomNumber] = useState("");
  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState("");
  const [discount, setDiscount] = useState("0");
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);

  // Fetch facilities for the form
  const { data: facilitiesData } = useQuery({
    queryKey: ["admin", "facilities"],
    queryFn: () => adminApi.getAllFacilities(),
  });

  // Create room mutation
  const createRoomMutation = useMutation({
    mutationFn: (roomData: {
      roomNumber: string;
      price: number;
      capacity: number;
      discount: number;
      images: File[];
      facilities: string[];
    }) => adminApi.createRoom(roomData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "rooms"] });
      navigate("/admin/rooms");
    },
  });

  const facilities = facilitiesData?.data?.facilities || [];

  const handleImageUpload = (files: FileList | null) => {
    if (files) {
      const fileArray = Array.from(files).filter((file) =>
        file.type.startsWith("image/"),
      );
      setUploadedImages((prev) => [...prev, ...fileArray].slice(0, 4)); // Max 4 images
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleImageUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFacilityChange = (facilityId: string, checked: boolean) => {
    if (checked) {
      setSelectedFacilities((prev) => [...prev, facilityId]);
    } else {
      setSelectedFacilities((prev) => prev.filter((id) => id !== facilityId));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const roomData = {
      roomNumber,
      price: parseFloat(price),
      capacity: parseInt(capacity),
      discount: parseInt(discount),
      images: uploadedImages, // Pass File[] directly for FormData upload
      facilities: selectedFacilities,
    };

    createRoomMutation.mutate(roomData);
  };

  const isFormValid =
    roomNumber && price && capacity && uploadedImages.length > 0;

  return (
    <main className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/admin/rooms")}
          className="flex items-center gap-2 text-[#B0B0B0] hover:text-[#1A1A1A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Rooms
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
            Add New Room
          </h1>
          <p className="text-[#B0B0B0]">
            Create a new room listing for your hotel
          </p>
        </div>
      </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Room Number */}
                <div>
                  <Label
                    htmlFor="roomNumber"
                    className="text-sm font-medium text-[#1A1A1A]"
                  >
                    Room Number
                  </Label>
                  <Input
                    id="roomNumber"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="e.g., Egypt7, USA, Qatar"
                    className="mt-2 bg-[#F7F7F7] border-0"
                    required
                  />
                </div>

                {/* Price */}
                <div>
                  <Label
                    htmlFor="price"
                    className="text-sm font-medium text-[#1A1A1A]"
                  >
                    Price (per night)
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="250.00"
                    className="mt-2 bg-[#F7F7F7] border-0"
                    required
                  />
                </div>

                {/* Capacity */}
                <div>
                  <Label
                    htmlFor="capacity"
                    className="text-sm font-medium text-[#1A1A1A]"
                  >
                    Capacity (guests)
                  </Label>
                  <Input
                    id="capacity"
                    type="number"
                    min="1"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    placeholder="4"
                    className="mt-2 bg-[#F7F7F7] border-0"
                    required
                  />
                </div>

                {/* Discount */}
                <div>
                  <Label
                    htmlFor="discount"
                    className="text-sm font-medium text-[#1A1A1A]"
                  >
                    Discount (%)
                  </Label>
                  <Select value={discount} onValueChange={setDiscount}>
                    <SelectTrigger className="mt-2 bg-[#F7F7F7] border-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">No discount</SelectItem>
                      <SelectItem value="10">10% Off</SelectItem>
                      <SelectItem value="20">20% Off</SelectItem>
                      <SelectItem value="30">30% Off</SelectItem>
                      <SelectItem value="50">50% Off</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Facilities */}
                <div>
                  <Label className="text-sm font-medium text-[#1A1A1A] mb-3 block">
                    Facilities
                  </Label>
                  <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto">
                    {facilities.map((facility) => (
                      <div
                        key={facility._id}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={facility._id}
                          checked={selectedFacilities.includes(facility._id)}
                          onCheckedChange={(checked) =>
                            handleFacilityChange(
                              facility._id,
                              checked as boolean,
                            )
                          }
                        />
                        <label
                          htmlFor={facility._id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {facility.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!isFormValid || createRoomMutation.isPending}
                  className="w-full h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white font-semibold"
                >
                  {createRoomMutation.isPending
                    ? "Creating Room..."
                    : "Create Room"}
                </Button>
              </form>
            </div>

            {/* Image Upload Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                  Room Images
                </h3>
                <p className="text-sm text-[#B0B0B0]">
                  Upload up to 4 high-quality images of the room
                </p>
              </div>

              {/* Upload Area */}
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors mb-6 ${
                  isDragOver
                    ? "border-[#4461F2] bg-[#4461F2]/5"
                    : uploadedImages.length > 0
                      ? "border-[#1ABC9C] bg-[#1ABC9C]/5"
                      : "border-[#1ABC9C] bg-[#F7F7F7]"
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <Upload className="h-12 w-12 text-[#1ABC9C] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2">
                  Drag & Drop or Choose a Room Images to Upload
                </h3>
                <p className="text-[#B0B0B0] mb-4">
                  JPG, PNG files up to 10MB each
                </p>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleImageUpload(e.target.files)}
                  className="hidden"
                  id="image-upload"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    document.getElementById("image-upload")?.click()
                  }
                  className="border-[#1ABC9C] text-[#1ABC9C] hover:bg-[#1ABC9C] hover:text-white"
                >
                  Choose Images
                </Button>
              </div>

              {/* Uploaded Images Preview */}
              {uploadedImages.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-[#1A1A1A] mb-3">
                    Uploaded Images ({uploadedImages.length}/4)
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {uploadedImages.map((file, index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden border border-gray-200">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`Room image ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-[#FF385C] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
    </main>
  );
}
