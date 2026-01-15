// API Configuration
export const API_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || "30000"),
};

// Feature Flags
export const FEATURES = {
  aiFeatures: process.env.NEXT_PUBLIC_ENABLE_AI_FEATURES === "true",
  socialFeatures: process.env.NEXT_PUBLIC_ENABLE_SOCIAL_FEATURES === "true",
  bookings: process.env.NEXT_PUBLIC_ENABLE_BOOKINGS === "true",
  reviews: process.env.NEXT_PUBLIC_ENABLE_REVIEWS === "true",
};

// App Configuration
export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "Aasiya Travel",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
};

// Analytics
export const ANALYTICS = {
  gaTrackingId: process.env.NEXT_PUBLIC_GA_TRACKING_ID || "",
  sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN || "",
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  login: "/auth/login",
  register: "/auth/register",
  logout: "/auth/logout",
  me: "/auth/me",
  refresh: "/auth/refresh",

  // Trips
  trips: "/trips",
  tripById: (id: string) => `/trips/${id}`,
  tripStats: "/trips/stats",

  // Destinations
  destinations: "/destinations",
  destinationById: (id: string) => `/destinations/${id}`,
  featuredDestinations: "/destinations/featured",
  searchDestinations: "/destinations/search",

  // Users
  profile: "/users/profile",
  preferences: "/users/preferences",
  changePassword: "/users/change-password",

  // AI Features
  generateItinerary: "/ai/generate-itinerary",
  chatAI: "/ai/chat",
  recommendations: "/ai/recommendations",
  translate: "/ai/translate",
  optimizeRoute: "/ai/optimize-route",

  // Bookings
  bookings: "/bookings",
  bookingById: (id: string) => `/bookings/${id}`,

  // Reviews
  reviews: "/reviews",
  reviewsByDestination: (id: string) => `/reviews/destination/${id}`,
  markHelpful: (id: string) => `/reviews/${id}/helpful`,

  // Social
  follow: (id: string) => `/social/follow/${id}`,
  unfollow: (id: string) => `/social/unfollow/${id}`,
  feed: "/social/feed",
  shareTrip: (id: string) => `/social/share-trip/${id}`,

  // Analytics
  dashboard: "/analytics/dashboard",
  trends: "/analytics/trends",

  // Maps
  geocode: "/maps/geocode",
  reverseGeocode: "/maps/reverse-geocode",
  calculateDistance: "/maps/calculate-distance",
  searchPlaces: "/maps/search-places",
  visualizeTrip: (id: string) => `/maps/visualize-trip/${id}`,
  createRouteMap: "/maps/create-route-map",
  optimizeMapRoute: "/maps/optimize-route",
  createAreaMap: "/maps/area-map",
};
