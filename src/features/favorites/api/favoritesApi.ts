import { apiClient } from "@/lib/api/axios";
import { PORTAL_URL } from "@/lib/constants";
import type { Room, PaginatedResponse, ApiResponse } from "@/types";

export const favoritesApi = {
  // Get user's favorite rooms
  getFavoriteRooms: async (): Promise<PaginatedResponse<Room>> => {
    const response = await apiClient.get(`${PORTAL_URL}/favorite-rooms`);
    return response.data;
  },

  // Add room to favorites
  addFavoriteRoom: async (roomId: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.post(`${PORTAL_URL}/favorite-rooms`, {
      roomId,
    });
    return response.data;
  },

  // Remove room from favorites
  removeFavoriteRoom: async (roomId: string): Promise<ApiResponse<null>> => {
    const response = await apiClient.delete(
      `${PORTAL_URL}/favorite-rooms/${roomId}`,
      {
        data: { roomId },
      },
    );
    return response.data;
  },
};
