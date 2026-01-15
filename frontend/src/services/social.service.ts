import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface FeedItem {
  trip_id: string;
  user_name: string;
  user_id: string;
  destination: string;
  start_date: string;
  status: string;
  created_at: string;
}

export const socialService = {
  // Follow user
  async followUser(userId: string): Promise<{ message: string }> {
    return api.post(API_ENDPOINTS.follow(userId));
  },

  // Unfollow user
  async unfollowUser(userId: string): Promise<{ message: string }> {
    return api.post(API_ENDPOINTS.unfollow(userId));
  },

  // Get social feed
  async getFeed(): Promise<{ feed: FeedItem[]; count: number }> {
    return api.get(API_ENDPOINTS.feed);
  },

  // Share trip
  async shareTrip(tripId: string): Promise<{
    message: string;
    share_url: string;
  }> {
    return api.post(API_ENDPOINTS.shareTrip(tripId));
  },
};
