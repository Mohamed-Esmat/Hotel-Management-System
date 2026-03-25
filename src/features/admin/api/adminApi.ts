import { apiClient } from "@/lib/api/axios";
import { ADMIN_URL } from "@/lib/constants";
import type {
  Room,
  Ad,
  User,
  Booking,
  Facility,
  ApiResponse,
  PaginatedResponse,
} from "@/types";

export const adminApi = {
  // Dashboard stats
  getDashboardStats: async (): Promise<
    ApiResponse<{
      rooms: number;
      facilities: number;
      ads: number;
      bookings: {
        pending: number;
        completed: number;
      };
      users: {
        user: number;
        admin: number;
      };
    }>
  > => {
    const response = await apiClient.get(`${ADMIN_URL}/dashboard`);
    return response.data;
  },

  // Rooms management
  getAllRooms: async (params?: {
    page?: number;
    size?: number;
  }): Promise<PaginatedResponse<Room>> => {
    const response = await apiClient.get(`${ADMIN_URL}/rooms`, { params });
    return response.data;
  },

  createRoom: async (roomData: {
    roomNumber: string;
    price: number;
    capacity: number;
    discount: number;
    images: File[];
    facilities: string[];
  }): Promise<ApiResponse<Room>> => {
    const formData = new FormData();
    formData.append("roomNumber", roomData.roomNumber);
    formData.append("price", roomData.price.toString());
    formData.append("capacity", roomData.capacity.toString());
    formData.append("discount", roomData.discount.toString());

    // Add multiple images
    roomData.images.forEach((image) => {
      formData.append("imgs", image);
    });

    // Add facilities as array
    roomData.facilities.forEach((facilityId) => {
      formData.append("facilities", facilityId);
    });

    const response = await apiClient.post(`${ADMIN_URL}/rooms`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  updateRoom: async (
    id: string,
    roomData: Partial<Room>,
  ): Promise<ApiResponse<Room>> => {
    const response = await apiClient.put(`${ADMIN_URL}/rooms/${id}`, roomData);
    return response.data;
  },

  deleteRoom: async (id: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete(`${ADMIN_URL}/rooms/${id}`);
    return response.data;
  },

  // Ads management
  getAllAds: async (params?: {
    page?: number;
    size?: number;
  }): Promise<PaginatedResponse<Ad>> => {
    const response = await apiClient.get(`${ADMIN_URL}/ads`, { params });
    return response.data;
  },

  createAd: async (adData: {
    roomId: string;
    discount: number;
    isActive: boolean;
  }): Promise<ApiResponse<Ad>> => {
    const response = await apiClient.post(`${ADMIN_URL}/ads`, adData);
    return response.data;
  },

  updateAd: async (
    id: string,
    adData: Partial<Ad>,
  ): Promise<ApiResponse<Ad>> => {
    const response = await apiClient.put(`${ADMIN_URL}/ads/${id}`, adData);
    return response.data;
  },

  deleteAd: async (id: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete(`${ADMIN_URL}/ads/${id}`);
    return response.data;
  },

  // Users management
  getAllUsers: async (params?: {
    page?: number;
    size?: number;
  }): Promise<PaginatedResponse<User>> => {
    const response = await apiClient.get(`${ADMIN_URL}/users`, { params });
    return response.data;
  },

  updateUser: async (
    id: string,
    userData: Partial<User>,
  ): Promise<ApiResponse<User>> => {
    const response = await apiClient.put(`${ADMIN_URL}/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async (id: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete(`${ADMIN_URL}/users/${id}`);
    return response.data;
  },

  // Bookings management
  getAllBookings: async (params?: {
    page?: number;
    size?: number;
  }): Promise<PaginatedResponse<Booking>> => {
    const response = await apiClient.get(`${ADMIN_URL}/booking`, { params });
    return response.data;
  },

  getBookingById: async (id: string): Promise<ApiResponse<Booking>> => {
    const response = await apiClient.get(`${ADMIN_URL}/booking/${id}`);
    return response.data;
  },

  deleteBooking: async (id: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete(`${ADMIN_URL}/booking/${id}`);
    return response.data;
  },

  updateBookingStatus: async (
    id: string,
    status: "pending" | "completed",
  ): Promise<ApiResponse<Booking>> => {
    const response = await apiClient.put(`${ADMIN_URL}/booking/${id}`, {
      status,
    });
    return response.data;
  },

  // Facilities management
  getAllFacilities: async (params?: {
    page?: number;
    size?: number;
  }): Promise<PaginatedResponse<Facility>> => {
    const response = await apiClient.get(`${ADMIN_URL}/room-facilities`, {
      params,
    });
    return response.data;
  },

  createFacility: async (facilityData: {
    name: string;
  }): Promise<ApiResponse<Facility>> => {
    const response = await apiClient.post(
      `${ADMIN_URL}/room-facilities`,
      facilityData,
    );
    return response.data;
  },

  updateFacility: async (
    id: string,
    facilityData: { name: string },
  ): Promise<ApiResponse<Facility>> => {
    const response = await apiClient.put(
      `${ADMIN_URL}/room-facilities/${id}`,
      facilityData,
    );
    return response.data;
  },

  deleteFacility: async (id: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete(
      `${ADMIN_URL}/room-facilities/${id}`,
    );
    return response.data;
  },
};
