import { apiClient } from "@/lib/api/axios";
import { PORTAL_URL } from "@/lib/constants";
import type { Ad } from "@/types";

export const adsApi = {
  // Get all ads
  getAllAds: async (): Promise<{
    success: boolean;
    message: string;
    data: { ads: Ad[] };
  }> => {
    const response = await apiClient.get(`${PORTAL_URL}/ads`);
    return response.data;
  },

  // Get ad details by ID
  getAdDetails: async (
    id: string,
  ): Promise<{ success: boolean; message: string; data: Ad }> => {
    const response = await apiClient.get(`${PORTAL_URL}/ads/${id}`);
    return response.data;
  },
};
