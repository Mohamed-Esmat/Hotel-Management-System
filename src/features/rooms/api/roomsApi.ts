import { apiClient } from "@/lib/api/axios";
import { PORTAL_URL } from "@/lib/constants";
import type { Room, PaginatedResponse, RoomFilterParams } from "@/types";

export const roomsApi = {
  // Get available rooms with filters
  getAvailableRooms: async (
    params?: RoomFilterParams,
  ): Promise<PaginatedResponse<Room>> => {
    const response = await apiClient.get(`${PORTAL_URL}/rooms/available`, {
      params,
    });
    return response.data;
  },

  // Get room details by ID
  getRoomDetails: async (
    id: string,
  ): Promise<{ success: boolean; message: string; data: { room: Room } }> => {
    const response = await apiClient.get(`${PORTAL_URL}/rooms/${id}`);
    return response.data;
  },
};
