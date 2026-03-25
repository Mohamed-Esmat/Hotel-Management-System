import { apiClient } from "@/lib/api/axios";
import { PORTAL_URL } from "@/lib/constants";

export interface CreateBookingData {
  startDate: string; // Format: "YYYY-MM-DD"
  endDate: string; // Format: "YYYY-MM-DD"
  room: string; // Room ID
  totalPrice: number;
}

export interface PayBookingData {
  token: string; // Stripe payment token
}

export interface BookingResponse {
  success: boolean;
  data: {
    booking: {
      _id: string;
      startDate: string;
      endDate: string;
      room: string;
      totalPrice: number;
      status: string;
      user: string;
      createdAt: string;
      updatedAt: string;
    };
  };
}

export interface PaymentResponse {
  success: boolean;
  data: {
    booking: {
      _id: string;
      status: string;
      payment: {
        status: string;
        transactionId: string;
        amount: number;
      };
    };
  };
}

export const bookingsApi = {
  // Create a new booking
  createBooking: async (
    bookingData: CreateBookingData,
  ): Promise<BookingResponse> => {
    const response = await apiClient.post(`${PORTAL_URL}/booking`, bookingData);
    return response.data;
  },

  // Pay for an existing booking
  payBooking: async (
    bookingId: string,
    paymentData: PayBookingData,
  ): Promise<PaymentResponse> => {
    const response = await apiClient.post(
      `${PORTAL_URL}/booking/${bookingId}/pay`,
      paymentData,
    );
    return response.data;
  },

  // Get booking details
  getBookingDetails: async (bookingId: string): Promise<BookingResponse> => {
    const response = await apiClient.get(`${PORTAL_URL}/booking/${bookingId}`);
    return response.data;
  },

  // Get all user's bookings
  getMyBookings: async () => {
    const response = await apiClient.get(`${PORTAL_URL}/booking/my`);
    return response.data;
  },
};
