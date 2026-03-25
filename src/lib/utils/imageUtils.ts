// Image placeholder utilities
export const imageUtils = {
  // Generate placeholder images based on room type or ID
  getPlaceholderImage: (room?: { _id?: string; roomNumber?: string }) => {
    if (!room) return "/placeholder-room.jpg";

    // Create different placeholder images based on room number or ID
    const roomId = room._id || room.roomNumber || "default";
    const hash = roomId.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);

    // Use different placeholder images
    const placeholders = [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop&crop=center",
    ];

    return placeholders[Math.abs(hash) % placeholders.length];
  },

  // Get the best available image for a room
  getBestImage: (room?: {
    images?: string[];
    _id?: string;
    roomNumber?: string;
  }) => {
    if (room?.images && room.images.length > 0 && room.images[0]) {
      return room.images[0];
    }
    return imageUtils.getPlaceholderImage(room);
  },

  // Get multiple images for galleries
  getRoomGallery: (room?: {
    images?: string[];
    _id?: string;
    roomNumber?: string;
  }) => {
    const realImages =
      room?.images?.filter((img) => img && img.trim() !== "") || [];
    const placeholder = imageUtils.getPlaceholderImage(room);

    if (realImages.length === 0) {
      // Return 4 different placeholder images for the gallery
      return Array.from({ length: 4 }, (_, i) => `${placeholder}&${i}`);
    }

    // Fill up to 4 images with placeholders if needed
    const gallery = [...realImages];
    while (gallery.length < 4) {
      gallery.push(`${placeholder}&${gallery.length}`);
    }

    return gallery.slice(0, 4);
  },
};
