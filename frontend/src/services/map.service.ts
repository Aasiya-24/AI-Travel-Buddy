import api from "../lib/api";

// Types
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  name: string;
  latitude: number;
  longitude: number;
  address?: string;
  type?: string;
  importance?: number;
  display_name?: string;
}

export interface Waypoint {
  name: string;
  lat: number;
  lng: number;
}

export interface Distance {
  kilometers: number;
  miles: number;
  meters: number;
}

// Geocoding - Convert address to coordinates
export const geocodeAddress = async (address: string): Promise<Location> => {
  const response = await api.post("/maps/geocode", { address });
  return response.data;
};

// Reverse Geocoding - Convert coordinates to address
export const reverseGeocode = async (
  latitude: number,
  longitude: number
): Promise<Location> => {
  const response = await api.post("/maps/reverse-geocode", {
    latitude,
    longitude,
  });
  return response.data;
};

// Calculate distance between two points
export const calculateDistance = async (
  origin: Coordinates,
  destination: Coordinates
): Promise<{ success: boolean; distance: Distance }> => {
  const response = await api.post("/maps/calculate-distance", {
    origin,
    destination,
  });
  return response.data;
};

// Search for places
export const searchPlaces = async (
  query: string,
  limit: number = 10
): Promise<{ success: boolean; count: number; results: Location[] }> => {
  const response = await api.post("/maps/search-places", { query, limit });
  return response.data;
};

// Get trip map visualization (returns HTML)
export const getTripMapVisualization = async (
  tripId: string
): Promise<Blob> => {
  const response = await api.get(`/maps/visualize-trip/${tripId}`, {
    responseType: "blob",
  });
  return response.data;
};

// Create custom route map (returns HTML)
export const createRouteMap = async (waypoints: Waypoint[]): Promise<Blob> => {
  const response = await api.post(
    "/maps/create-route-map",
    { waypoints },
    {
      responseType: "blob",
    }
  );
  return response.data;
};

// Optimize route order
export const optimizeRoute = async (
  cities: Waypoint[]
): Promise<{
  success: boolean;
  original_order: string[];
  optimized_order: string[];
  total_distance_km: number;
  total_distance_miles: number;
  waypoints: Waypoint[];
}> => {
  const response = await api.post("/maps/optimize-route", { cities });
  return response.data;
};

// Create area map with radius (returns HTML)
export const createAreaMap = async (
  center: Coordinates,
  radius_km: number = 5,
  title: string = "Area Map"
): Promise<Blob> => {
  const response = await api.post(
    "/maps/area-map",
    { center, radius_km, title },
    {
      responseType: "blob",
    }
  );
  return response.data;
};

// Helper: Convert blob to URL for iframe display
export const blobToURL = (blob: Blob): string => {
  return URL.createObjectURL(blob);
};

// Helper: Get coordinates for a destination
export const getDestinationCoordinates = async (
  destinationName: string
): Promise<Coordinates | null> => {
  try {
    const result = await geocodeAddress(destinationName);
    if (result && result.latitude && result.longitude) {
      return {
        lat: result.latitude,
        lng: result.longitude,
      };
    }
    return null;
  } catch (error) {
    console.error("Failed to get coordinates:", error);
    return null;
  }
};

// Helper: Calculate total trip distance
export const calculateTripDistance = async (
  waypoints: Waypoint[]
): Promise<number> => {
  if (waypoints.length < 2) return 0;

  let totalDistance = 0;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const origin = { lat: waypoints[i].lat, lng: waypoints[i].lng };
    const destination = {
      lat: waypoints[i + 1].lat,
      lng: waypoints[i + 1].lng,
    };

    const result = await calculateDistance(origin, destination);
    totalDistance += result.distance.kilometers;
  }

  return Math.round(totalDistance * 100) / 100; // Round to 2 decimal places
};

export default {
  geocodeAddress,
  reverseGeocode,
  calculateDistance,
  searchPlaces,
  getTripMapVisualization,
  createRouteMap,
  optimizeRoute,
  createAreaMap,
  blobToURL,
  getDestinationCoordinates,
  calculateTripDistance,
};
