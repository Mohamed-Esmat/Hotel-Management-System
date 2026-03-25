import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { favoritesApi } from "@/features/favorites/api/favoritesApi";
import { toast } from "sonner";
import type { Room } from "@/types";

export function useFavorites() {
  const queryClient = useQueryClient();

  // Get user's favorite rooms
  const { data: favoritesData, isLoading } = useQuery({
    queryKey: ["favorites"],
    queryFn: () => favoritesApi.getFavoriteRooms(),
  });

  // Get user's favorite rooms - Handle different possible API response structures
  const favoriteRooms: Room[] = (favoritesData?.data as any)?.favoriteRooms?.[0]?.rooms ||
                               (favoritesData?.data as any)?.rooms ||
                               (favoritesData?.data as any) ||
                               [];
  const favoriteRoomIds = favoriteRooms.map((room: Room) => room._id);

  // Add to favorites mutation
  const addToFavoritesMutation = useMutation({
    mutationFn: favoritesApi.addFavoriteRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast.success("Added to favorites!");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to add to favorites",
      );
    },
  });

  // Remove from favorites mutation
  const removeFromFavoritesMutation = useMutation({
    mutationFn: favoritesApi.removeFavoriteRoom,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      toast.success("Removed from favorites");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to remove from favorites",
      );
    },
  });

  // Toggle favorite status
  const toggleFavorite = (roomId: string) => {
    if (favoriteRoomIds.includes(roomId)) {
      removeFromFavoritesMutation.mutate(roomId);
    } else {
      addToFavoritesMutation.mutate(roomId);
    }
  };

  // Check if room is favorite
  const isFavorite = (roomId: string) => {
    return favoriteRoomIds.includes(roomId);
  };

  return {
    favoriteRooms,
    favoriteRoomIds,
    isLoading,
    toggleFavorite,
    isFavorite,
    addToFavorites: addToFavoritesMutation.mutate,
    removeFromFavorites: removeFromFavoritesMutation.mutate,
    isAddingToFavorites: addToFavoritesMutation.isPending,
    isRemovingFromFavorites: removeFromFavoritesMutation.isPending,
  };
}
