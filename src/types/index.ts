// User types
export interface User {
  _id: string;
  userName: string;
  email: string;
  phoneNumber: string;
  country: string;
  role: "user" | "admin";
  profileImage?: string;
  verified: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Room types
export interface Facility {
  _id: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Room {
  _id: string;
  roomNumber: string;
  price: number;
  capacity: number;
  discount: number;
  images?: string[]; // Changed from imgs to images to match API response
  facilities: Facility[];
  createdBy?: User;
  createdAt: string;
  updatedAt?: string;
}

// Booking types
export type BookingStatus = "pending" | "completed";

export interface Booking {
  _id: string;
  startDate: string;
  endDate: string;
  room: Room;
  user: User;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  updatedAt?: string;
}

// Ad types
export interface Ad {
  _id: string;
  room: Room;
  discount: number;
  isActive: boolean;
  createdBy?: User;
  createdAt: string;
  updatedAt?: string;
}

// Review types
export interface Review {
  _id: string;
  room: Room | string;
  user: User;
  rating: number;
  review: string;
  createdAt: string;
  updatedAt?: string;
}

// Comment types
export interface Comment {
  _id: string;
  room: Room | string;
  user: User;
  comment: string;
  createdAt: string;
  updatedAt?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedData<T> {
  rooms?: T[];
  users?: T[];
  booking?: T[]; // Note: booking API returns singular 'booking' not 'bookings'
  bookings?: T[];
  ads?: T[];
  facilities?: T[];
  totalCount: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: PaginatedData<T>;
}

// Auth response types
export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

// Error response
export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

// Pagination params
export interface PaginationParams {
  page?: number;
  size?: number;
}

// Room filter params
export interface RoomFilterParams extends PaginationParams {
  startDate?: string;
  endDate?: string;
  capacity?: number;
}
