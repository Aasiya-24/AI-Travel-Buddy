import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface DashboardStats {
  total_users: number;
  active_users: number;
  total_trips: number;
  total_destinations: number;
  trip_stats: {
    planned: number;
    ongoing: number;
    completed: number;
  };
  popular_destinations: Array<{
    name: string;
    trips: number;
  }>;
}

export interface TravelTrends {
  monthly_trips: Array<{
    _id: { year: number; month: number };
    count: number;
  }>;
  budget_trends: Array<{
    _id: string;
    count: number;
  }>;
  interest_trends: Array<{
    interest: string;
    count: number;
  }>;
}

export const analyticsService = {
  // Get dashboard statistics
  async getDashboardStats(): Promise<DashboardStats> {
    return api.get(API_ENDPOINTS.dashboard);
  },

  // Get travel trends
  async getTravelTrends(): Promise<TravelTrends> {
    return api.get(API_ENDPOINTS.trends);
  },
};
