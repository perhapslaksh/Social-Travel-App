// User types
export interface User {
  _id: string;
  username: string;
  email: string;
  passwordHash: string;
  bio?: string;
  avatar?: string;
  followers: string[];
  following: string[];
  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  _id: string;
  username: string;
  bio?: string;
  avatar?: string;
  followerCount: number;
  followingCount: number;
  reviewCount: number;
  bookmarkCount: number;
  isPrivate: boolean;
  isFollowing?: boolean;
  isFollowedBy?: boolean;
}

// Place types
export interface Place {
  _id: string;
  name: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  city?: string;
  country?: string;
  description?: string;
  averageRating: number;
  reviewCount: number;
  bookmarkCount: number;
  category?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlaceWithDetails extends Place {
  userRating?: number;
  userReview?: Review;
  isBookmarked?: boolean;
}

// Bookmark types
export interface Bookmark {
  _id: string;
  userId: string;
  placeId: string;
  rating?: number;
  reviewText?: string;
  tags: string[];
  photoUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Review types
export interface Review {
  _id: string;
  userId: string;
  placeId: string;
  rating: number;
  text: string;
  tags: string[];
  photos: string[];
  likes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewWithUser extends Review {
  user: {
    _id: string;
    username: string;
    avatar?: string;
  };
}

// List types
export interface TravelList {
  _id: string;
  userId: string;
  name: string;
  description?: string;
  placeIds: string[];
  coverPhoto?: string;
  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Auth types
export interface AuthResponse {
  user: {
    _id: string;
    username: string;
    email: string;
    avatar?: string;
  };
  token: string;
}

export interface AuthContext {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Feed types
export interface FeedItem {
  _id: string;
  type: 'bookmark' | 'review';
  userId: string;
  placeId: string;
  placeName: string;
  userName: string;
  userAvatar?: string;
  rating?: number;
  text?: string;
  photoUrls: string[];
  createdAt: Date;
}
