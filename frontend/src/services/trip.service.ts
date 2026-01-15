import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface Trip {
  id: string;
  user_id: string;
  destination: string;
  start_date: string;
  end_date: string;
  travelers: number;
  budget: "low" | "medium" | "high" | "luxury";
  interests: string[];
  status: "planned" | "ongoing" | "completed" | "cancelled";
  itinerary: any[];
  notes: string;
  places_to_visit: any[];
  accommodations: any[];
  transportation: any[];
  total_cost: number;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTripData {
  destination: string;
  start_date: string;
  end_date: string;
  travelers?: number;
  budget?: string;
  interests?: string[];
  notes?: string;
}

export const tripService = {
  // Get all trips
  async getTrips(status?: string): Promise<{ trips: Trip[]; count: number }> {
    const url = status
      ? `${API_ENDPOINTS.trips}?status=${status}`
      : API_ENDPOINTS.trips;
    return api.get(url);
  },

  // Get trip by ID
  async getTripById(id: string): Promise<{ trip: Trip }> {
    return api.get(API_ENDPOINTS.tripById(id));
  },

  // Create trip
  async createTrip(
    data: CreateTripData
  ): Promise<{ message: string; trip: Trip }> {
    return api.post(API_ENDPOINTS.trips, data);
  },

  // Update trip
  async updateTrip(
    id: string,
    data: Partial<Trip>
  ): Promise<{ message: string; trip: Trip }> {
    return api.put(API_ENDPOINTS.tripById(id), data);
  },

  // Delete trip
  async deleteTrip(id: string): Promise<{ message: string }> {
    return api.delete(API_ENDPOINTS.tripById(id));
  },

  // Get trip statistics
  async getTripStats(): Promise<{
    total_trips: number;
    upcoming_trips: number;
    completed_trips: number;
    ongoing_trips: number;
    total_destinations: number;
  }> {
    return api.get(API_ENDPOINTS.tripStats);
  },
};

// Export individual functions for convenience
export const {
  getTrips,
  getTripById,
  createTrip,
  updateTrip,
  deleteTrip,
  getTripStats,
} = tripService;
