"use client";

import { useState } from "react";
import {
  optimizeRoute,
  createRouteMap,
  blobToURL,
  type Waypoint,
} from "@/services/map.service";

export default function RouteOptimizer() {
  const [waypoints, setWaypoints] = useState<Waypoint[]>([]);
  const [newWaypoint, setNewWaypoint] = useState({
    name: "",
    lat: "",
    lng: "",
  });
  const [optimizedRoute, setOptimizedRoute] = useState<any>(null);
  const [mapUrl, setMapUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addWaypoint = () => {
    if (newWaypoint.name && newWaypoint.lat && newWaypoint.lng) {
      setWaypoints([
        ...waypoints,
        {
          name: newWaypoint.name,
          lat: parseFloat(newWaypoint.lat),
          lng: parseFloat(newWaypoint.lng),
        },
      ]);
      setNewWaypoint({ name: "", lat: "", lng: "" });
      setError(null);
    }
  };

  const removeWaypoint = (index: number) => {
    setWaypoints(waypoints.filter((_, i) => i !== index));
  };

  const handleOptimize = async () => {
    if (waypoints.length < 2) {
      setError("Please add at least 2 waypoints");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Optimize route
      const optimized = await optimizeRoute(waypoints);
      setOptimizedRoute(optimized);

      // Create map visualization
      const mapBlob = await createRouteMap(optimized.waypoints);
      const url = blobToURL(mapBlob);

      // Revoke old URL if exists
      if (mapUrl) {
        URL.revokeObjectURL(mapUrl);
      }

      setMapUrl(url);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to optimize route");
      console.error("Optimization error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Route Optimizer
        </h2>

        {/* Add Waypoint Form */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold mb-3 text-gray-700">Add Waypoint</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Place name"
              value={newWaypoint.name}
              onChange={(e) =>
                setNewWaypoint({ ...newWaypoint, name: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              step="any"
              placeholder="Latitude"
              value={newWaypoint.lat}
              onChange={(e) =>
                setNewWaypoint({ ...newWaypoint, lat: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              step="any"
              placeholder="Longitude"
              value={newWaypoint.lng}
              onChange={(e) =>
                setNewWaypoint({ ...newWaypoint, lng: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={addWaypoint}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        {/* Waypoints List */}
        {waypoints.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-3 text-gray-700">
              Current Waypoints ({waypoints.length})
            </h3>
            <div className="space-y-2">
              {waypoints.map((wp, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-blue-600">{index + 1}</span>
                    <div>
                      <p className="font-medium">{wp.name}</p>
                      <p className="text-sm text-gray-500">
                        {wp.lat.toFixed(4)}, {wp.lng.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeWaypoint(index)}
                    className="px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Optimize Button */}
        <button
          onClick={handleOptimize}
          disabled={waypoints.length < 2 || loading}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold"
        >
          {loading ? "Optimizing..." : "Optimize Route"}
        </button>

        {/* Error Message */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Optimized Results */}
        {optimizedRoute && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-3">
              Optimization Results
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Total Distance</p>
                <p className="text-2xl font-bold text-green-700">
                  {optimizedRoute.total_distance_km} km
                </p>
                <p className="text-sm text-gray-500">
                  ({optimizedRoute.total_distance_miles} miles)
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Optimized Order</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {optimizedRoute.optimized_order.map(
                    (city: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm"
                      >
                        {idx + 1}. {city}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Map Visualization */}
        {mapUrl && (
          <div className="mt-6">
            <h3 className="font-semibold mb-3 text-gray-700">
              Route Visualization
            </h3>
            <iframe
              src={mapUrl}
              style={{ width: "100%", height: "600px", border: "none" }}
              className="rounded-lg shadow-lg"
              title="Optimized Route Map"
            />
          </div>
        )}
      </div>
    </div>
  );
}
