import { useState } from "react";
import {
  useParams,
  useSearchParams,
  Link,
  useNavigate,
} from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Elements } from "@stripe/react-stripe-js";
import { Upload, Check, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { roomsApi } from "@/features/rooms/api/roomsApi";
import { bookingsApi } from "@/features/bookings/api/bookingsApi";
import { stripePromise } from "@/lib/stripe/config";
import { imageUtils } from "@/lib/utils/imageUtils";
import { toast } from "sonner";
import type { Room } from "@/types";
import { StripePaymentForm } from "./StripePaymentForm";

export default function BookingPaymentPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get booking ID from URL params
  const bookingId = searchParams.get("bookingId") || "";

  // Form state for bank transfer
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [bankName, setBankName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  // Fetch room details
  const { data: roomData, isLoading: isLoadingRoom } = useQuery({
    queryKey: ["room", roomId],
    queryFn: () => roomsApi.getRoomDetails(roomId!),
    enabled: !!roomId,
  });

  // Fetch booking details
  const { data: bookingData, isLoading: isLoadingBooking } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => bookingsApi.getBookingDetails(bookingId!),
    enabled: !!bookingId,
  });

  const room: Room | null = roomData?.data?.room || null;
  const booking = bookingData?.data?.booking || null;

  // Bank transfer payment mutation
  const bankTransferMutation = useMutation({
    mutationFn: async (_data: { file: File; bankName: string; senderName: string }) => {
      // In a real app, you'd upload the file and then create the payment
      // For now, we'll simulate with a dummy token
      const dummyToken = "tok_bankTransfer_" + Date.now();
      return bookingsApi.payBooking(bookingId, { token: dummyToken });
    },
    onSuccess: () => {
      toast.success("Payment submitted successfully!");
      navigate(`/booking/${roomId}/completed?bookingId=${bookingId}`);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to submit payment proof. Please try again.");
    },
  });

  const isLoading = isLoadingRoom || isLoadingBooking;

  const nights = booking
    ? Math.ceil(
        (new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      )
    : 0;

  const subtotal = booking ? booking.totalPrice : 0;
  const tax = subtotal * 0.1; // 10% tax
  const finalTotal = subtotal + tax;

  const handleFileUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setProofFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleBankTransferSubmit = () => {
    if (proofFile && bankName && senderName) {
      bankTransferMutation.mutate({
        file: proofFile,
        bankName,
        senderName,
      });
    }
  };

  const handleStripePaymentSuccess = () => {
    navigate(`/booking/${roomId}/completed?bookingId=${bookingId}`);
  };

  const handleCancel = () => {
    navigate(`/rooms/${roomId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4461F2]"></div>
      </div>
    );
  }

  if (!room || !booking) {
    return (
      <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">
            {!booking ? "Booking Not Found" : "Room Not Found"}
          </h2>
          <Button asChild>
            <Link to="/rooms">Browse Rooms</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <div className="min-h-screen bg-[#FAFBFC]">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 max-w-7xl">
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-2 sm:space-x-4">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#4461F2] text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                    <Check className="h-3 w-3 sm:h-4 sm:w-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">
                    Payment
                  </span>
                </div>

                <div className="w-6 sm:w-12 h-0.5 bg-gray-200"></div>

                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                    2
                  </div>
                  <span className="text-xs sm:text-sm text-gray-400 hidden sm:inline">Confirmation</span>
                  <span className="text-xs sm:text-sm text-gray-400 sm:hidden">Confirm</span>
                </div>

                <div className="w-6 sm:w-12 h-0.5 bg-gray-200"></div>

                <div className="flex items-center space-x-1 sm:space-x-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                    3
                  </div>
                  <span className="text-xs sm:text-sm text-gray-400 hidden sm:inline">Completion</span>
                  <span className="text-xs sm:text-sm text-gray-400 sm:hidden">Done</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-2">Payment</h1>
            <p className="text-base sm:text-lg text-[#B0B0B0]">
              Complete your booking by making the payment
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Left: Payment Details */}
            <div className="space-y-4 sm:space-y-6">
              <Card className="border-gray-100">
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl text-[#1A1A1A]">
                    Payment Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <div className="bg-[#F7F7F7] rounded-lg p-3 sm:p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm sm:text-base text-[#B0B0B0]">Tax (10%)</span>
                      <span className="text-sm sm:text-base text-[#1A1A1A] font-medium">
                        ${tax.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm sm:text-base text-[#B0B0B0]">Subtotal</span>
                      <span className="text-sm sm:text-base text-[#1A1A1A] font-medium">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between">
                        <span className="text-base sm:text-lg font-semibold text-[#1A1A1A]">
                          Total
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#4461F2]">
                          ${finalTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Booking Summary */}
              <Card className="border-gray-100">
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl text-[#1A1A1A]">
                    Booking Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3 sm:gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={imageUtils.getBestImage(room)}
                        alt={room.roomNumber}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm sm:text-base text-[#1A1A1A] truncate">
                        {room.roomNumber}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B0B0B0]">Jakarta, Indonesia</p>
                      <div className="mt-2 space-y-1">
                        <p className="text-xs sm:text-sm text-[#B0B0B0]">
                          {new Date(booking.startDate).toLocaleDateString()} -{" "}
                          {new Date(booking.endDate).toLocaleDateString()}
                        </p>
                        <p className="text-xs sm:text-sm text-[#B0B0B0]">
                          {nights} night{nights !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: Payment Methods */}
            <div>
              <Card className="border-gray-100">
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl text-[#1A1A1A]">
                    Choose Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="stripe" className="space-y-4 sm:space-y-6">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="stripe" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                        <CreditCard className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Credit Card</span>
                        <span className="sm:hidden">Card</span>
                      </TabsTrigger>
                      <TabsTrigger value="bank" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                        <Upload className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Bank Transfer</span>
                        <span className="sm:hidden">Bank</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="stripe" className="space-y-0">
                      <StripePaymentForm
                        bookingId={bookingId}
                        totalAmount={finalTotal}
                        onPaymentSuccess={handleStripePaymentSuccess}
                      />
                    </TabsContent>

                    <TabsContent value="bank" className="space-y-4 sm:space-y-6">
                      <div className="space-y-3 sm:space-y-4">
                        <h3 className="font-semibold text-sm sm:text-base text-[#1A1A1A]">
                          Bank Transfer Details
                        </h3>

                        <div className="space-y-2 sm:space-y-3">
                          <div className="border rounded-lg p-3 sm:p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm sm:text-base text-[#1A1A1A]">BCA</span>
                              <Badge
                                variant="outline"
                                className="text-[#4461F2] border-[#4461F2] text-xs"
                              >
                                Recommended
                              </Badge>
                            </div>
                            <p className="text-xs sm:text-sm text-[#B0B0B0]">
                              Account: 2208 1996 1201
                            </p>
                            <p className="text-xs sm:text-sm text-[#B0B0B0]">
                              Staycation Travel
                            </p>
                          </div>

                          <div className="border rounded-lg p-3 sm:p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-sm sm:text-base text-[#1A1A1A]">
                                Mandiri
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-[#B0B0B0]">
                              Account: 2208 1996 1202
                            </p>
                            <p className="text-xs sm:text-sm text-[#B0B0B0]">
                              Staycation Travel
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* File Upload Area */}
                      <div>
                        <Label
                          htmlFor="proof-upload"
                          className="text-sm font-medium text-[#1A1A1A]"
                        >
                          Payment Receipt
                        </Label>
                        <div
                          className={`mt-2 border-2 border-dashed rounded-xl p-4 sm:p-6 lg:p-8 text-center transition-colors ${
                            isDragOver
                              ? "border-[#4461F2] bg-[#4461F2]/5"
                              : proofFile
                                ? "border-[#1ABC9C] bg-[#1ABC9C]/5"
                                : "border-gray-300 bg-[#F7F7F7]"
                          }`}
                          onDrop={handleDrop}
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                        >
                          {proofFile ? (
                            <div className="space-y-2">
                              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#1ABC9C] rounded-full flex items-center justify-center mx-auto">
                                <Check className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                              </div>
                              <p className="font-medium text-sm sm:text-base text-[#1A1A1A] break-all">
                                {proofFile.name}
                              </p>
                              <p className="text-xs sm:text-sm text-[#B0B0B0]">
                                {(proofFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setProofFile(null)}
                                className="mt-2"
                              >
                                Remove
                              </Button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Upload className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-[#B0B0B0] mx-auto" />
                              <p className="font-medium text-sm sm:text-base text-[#1A1A1A] px-2">
                                <span className="hidden sm:inline">Drag & Drop or Choose a Payment Receipt to Upload</span>
                                <span className="sm:hidden">Upload Payment Receipt</span>
                              </p>
                              <p className="text-xs sm:text-sm text-[#B0B0B0]">
                                JPG, PNG or PDF (Max 10MB)
                              </p>
                              <Input
                                id="proof-upload"
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileUpload(file);
                                }}
                                className="hidden"
                              />
                              <Button
                                variant="outline"
                                onClick={() =>
                                  document.getElementById("proof-upload")?.click()
                                }
                                className="mt-2"
                              >
                                Choose File
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bank Selection */}
                      <div>
                        <Label
                          htmlFor="bank-name"
                          className="text-sm font-medium text-[#1A1A1A]"
                        >
                          Bank Name
                        </Label>
                        <Input
                          id="bank-name"
                          value={bankName}
                          onChange={(e) => setBankName(e.target.value)}
                          placeholder="e.g., BCA, Mandiri, BNI"
                          className="mt-2 bg-[#F7F7F7] border-0 h-10 sm:h-11"
                        />
                      </div>

                      {/* Sender Name */}
                      <div>
                        <Label
                          htmlFor="sender-name"
                          className="text-sm font-medium text-[#1A1A1A]"
                        >
                          Account Holder Name
                        </Label>
                        <Input
                          id="sender-name"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Name as shown on your bank account"
                          className="mt-2 bg-[#F7F7F7] border-0 h-10 sm:h-11"
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                        <Button
                          onClick={handleBankTransferSubmit}
                          disabled={
                            !proofFile || !bankName.trim() || !senderName.trim() || bankTransferMutation.isPending
                          }
                          className="flex-1 h-11 sm:h-12 bg-[#4461F2] hover:bg-[#3651E2] text-white font-semibold text-sm sm:text-base"
                        >
                          {bankTransferMutation.isPending ? "Submitting..." : "Continue to Book"}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={handleCancel}
                          className="sm:px-6 h-11 sm:h-12 border-gray-300 text-sm sm:text-base"
                        >
                          Cancel
                        </Button>
                      </div>

                      <p className="text-xs text-[#B0B0B0] text-center px-2">
                        Please ensure the transfer amount matches exactly with the
                        total amount above
                      </p>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Elements>
  );
}