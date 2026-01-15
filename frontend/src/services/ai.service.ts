import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface GenerateItineraryRequest {
  destination: string;
  days: number;
  interests: string[];
  budget: "low" | "medium" | "high" | "luxury";
  travelers?: number;
  travel_style?: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatMessage[];
}

export interface RecommendationsRequest {
  preferences: {
    interests: string[];
    travel_style?: string;
  };
  budget: string;
  duration: number;
}

export const aiService = {
  // Generate AI-powered itinerary
  async generateItinerary(data: GenerateItineraryRequest): Promise<{
    message: string;
    itinerary_id: string;
    itinerary: any;
  }> {
    return api.post(API_ENDPOINTS.generateItinerary, data);
  },

  // Chat with AI assistant
  async chat(data: ChatRequest): Promise<{
    reply: string;
    timestamp: string;
  }> {
    return api.post(API_ENDPOINTS.chatAI, data);
  },

  // Get personalized recommendations
  async getRecommendations(data: RecommendationsRequest): Promise<{
    recommendations: Array<{
      destination: string;
      reason: string;
      highlights: string[];
      best_for: string[];
      estimated_budget: string;
      best_season: string;
    }>;
  }> {
    return api.post(API_ENDPOINTS.recommendations, data);
  },

  // Translate text
  async translate(
    text: string,
    targetLanguage: string
  ): Promise<{
    original: string;
    translation: string;
    target_language: string;
  }> {
    return api.post(API_ENDPOINTS.translate, {
      text,
      target_language: targetLanguage,
    });
  },

  // Optimize route
  async optimizeRoute(cities: string[]): Promise<{
    original_order: string[];
    optimized_order: string[];
    savings: string;
    total_distance: string;
  }> {
    return api.post(API_ENDPOINTS.optimizeRoute, { cities });
  },
};

// Export individual functions for convenience
export const {
  generateItinerary,
  chat,
  getRecommendations,
  translate,
  optimizeRoute,
} = aiService;
