import axios, { AxiosInstance } from 'axios';
import { config } from './config';

let apiClient: AxiosInstance | null = null;

export const getApiClient = (): AxiosInstance => {
  if (!apiClient) {
    apiClient = axios.create({
      baseURL: config.API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    // Add response interceptor for token refresh
    apiClient.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const response = await apiClient!.post('/auth/refresh');
            const { token } = response.data;

            if (typeof window !== 'undefined') {
              localStorage.setItem('authToken', token);
            }

            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return apiClient!(originalRequest);
          } catch (refreshError) {
            if (typeof window !== 'undefined') {
              localStorage.removeItem('authToken');
              window.location.href = '/login';
            }
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Add auth token to requests
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  return apiClient;
};

export const api = {
  // Auth endpoints
  auth: {
    signup: (username: string, email: string, password: string) =>
      getApiClient().post('/auth/signup', { username, email, password }),
    login: (email: string, password: string) =>
      getApiClient().post('/auth/login', { email, password }),
    logout: () => getApiClient().post('/auth/logout'),
    refresh: () => getApiClient().post('/auth/refresh'),
    me: () => getApiClient().get('/auth/me'),
  },

  // User endpoints
  users: {
    getProfile: (userId: string) => getApiClient().get(`/users/${userId}`),
    updateProfile: (userId: string, data: any) =>
      getApiClient().put(`/users/${userId}`, data),
    follow: (userId: string) => getApiClient().post(`/users/${userId}/follow`),
    unfollow: (userId: string) =>
      getApiClient().post(`/users/${userId}/unfollow`),
    getFollowers: (userId: string) =>
      getApiClient().get(`/users/${userId}/followers`),
    getFollowing: (userId: string) =>
      getApiClient().get(`/users/${userId}/following`),
    search: (query: string) =>
      getApiClient().get('/users/search', { params: { q: query } }),
  },

  // Places endpoints
  places: {
    search: (query: string) =>
      getApiClient().get('/places/search', { params: { q: query } }),
    getById: (placeId: string) =>
      getApiClient().get(`/places/${placeId}`),
    getNearby: (latitude: number, longitude: number, radius: number = 10) =>
      getApiClient().get('/places/nearby', {
        params: { latitude, longitude, radius },
      }),
    create: (data: any) => getApiClient().post('/places', data),
  },

  // Bookmark endpoints
  bookmarks: {
    create: (placeId: string, data: any) =>
      getApiClient().post(`/bookmarks`, { ...data, placeId }),
    getByUserId: (userId: string) =>
      getApiClient().get(`/bookmarks/user/${userId}`),
    delete: (bookmarkId: string) =>
      getApiClient().delete(`/bookmarks/${bookmarkId}`),
    update: (bookmarkId: string, data: any) =>
      getApiClient().put(`/bookmarks/${bookmarkId}`, data),
  },

  // Review endpoints
  reviews: {
    create: (placeId: string, data: any) =>
      getApiClient().post('/reviews', { ...data, placeId }),
    getByPlace: (placeId: string) =>
      getApiClient().get(`/reviews/place/${placeId}`),
    getByUser: (userId: string) =>
      getApiClient().get(`/reviews/user/${userId}`),
    delete: (reviewId: string) =>
      getApiClient().delete(`/reviews/${reviewId}`),
    update: (reviewId: string, data: any) =>
      getApiClient().put(`/reviews/${reviewId}`, data),
  },

  // Lists endpoints
  lists: {
    create: (data: any) => getApiClient().post('/lists', data),
    getByUserId: (userId: string) =>
      getApiClient().get(`/lists/user/${userId}`),
    getById: (listId: string) => getApiClient().get(`/lists/${listId}`),
    update: (listId: string, data: any) =>
      getApiClient().put(`/lists/${listId}`, data),
    delete: (listId: string) => getApiClient().delete(`/lists/${listId}`),
    addPlace: (listId: string, placeId: string) =>
      getApiClient().post(`/lists/${listId}/places`, { placeId }),
    removePlace: (listId: string, placeId: string) =>
      getApiClient().delete(`/lists/${listId}/places/${placeId}`),
  },

  // Feed endpoints
  feed: {
    getFollowing: (page: number = 1) =>
      getApiClient().get('/feed/following', { params: { page } }),
    getDiscover: (page: number = 1) =>
      getApiClient().get('/feed/discover', { params: { page } }),
  },

  // City endpoints
  cities: {
    getPage: (cityName: string) =>
      getApiClient().get(`/cities/${cityName}`),
    trending: (cityName: string) =>
      getApiClient().get(`/cities/${cityName}/trending`),
  },
};
