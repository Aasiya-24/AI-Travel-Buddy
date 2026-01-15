import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  helpful_count: number;
  created_at: string;
}

export interface CreateReviewData {
  destination_id: string;
  rating: number;
  comment: string;
  photos?: string[];
}

export const reviewService = {
  // Get reviews by destination
  async getReviewsByDestination(destinationId: string): Promise<{
    reviews: Review[];
    count: number;
    average_rating: number;
  }> {
    return api.get(API_ENDPOINTS.reviewsByDestination(destinationId));
  },

  // Create review
  async createReview(data: CreateReviewData): Promise<{
    message: string;
    review_id: string;
  }> {
    return api.post(API_ENDPOINTS.reviews, data);
  },

  // Mark review as helpful
  async markHelpful(reviewId: string): Promise<{ message: string }> {
    return api.post(API_ENDPOINTS.markHelpful(reviewId));
  },
};
