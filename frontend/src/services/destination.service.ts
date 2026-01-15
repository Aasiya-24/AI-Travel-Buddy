import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image_url: string;
  category: string;
  price_range: string;
  rating: number;
  reviews_count: number;
  coordinates: { lat: number; lng: number };
  best_time_to_visit: string[];
  popular_activities: string[];
  tags: string[];
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export const destinationService = {
  // Get all destinations
  async getDestinations(params?: {
    category?: string;
    price_range?: string;
    search?: string;
    limit?: number;
    skip?: number;
  }): Promise<{
    destinations: Destination[];
    count: number;
    total: number;
  }> {
    const queryParams = new URLSearchParams(params as any).toString();
    const url = queryParams
      ? `${API_ENDPOINTS.destinations}?${queryParams}`
      : API_ENDPOINTS.destinations;
    return api.get(url);
  },

  // Get destination by ID
  async getDestinationById(id: string): Promise<{ destination: Destination }> {
    return api.get(API_ENDPOINTS.destinationById(id));
  },

  // Get featured destinations
  async getFeaturedDestinations(limit: number = 10): Promise<{
    destinations: Destination[];
    count: number;
  }> {
    return api.get(`${API_ENDPOINTS.featuredDestinations}?limit=${limit}`);
  },

  // Search destinations
  async searchDestinations(data: {
    query?: string;
    categories?: string[];
    price_ranges?: string[];
    min_rating?: number;
  }): Promise<{
    destinations: Destination[];
    count: number;
  }> {
    return api.post(API_ENDPOINTS.searchDestinations, data);
  },

  // Get categories
  async getCategories(): Promise<{ categories: string[]; count: number }> {
    return api.get(`${API_ENDPOINTS.destinations}/categories`);
  },
};

// Export individual functions for convenience
export const {
  getDestinations: getAllDestinations,
  getDestinationById,
  getFeaturedDestinations,
  searchDestinations,
  getCategories,
} = destinationService;
