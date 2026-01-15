"use client";

import { useState, useEffect } from "react";
import { getTripMapVisualization, blobToURL } from "@/services/map.service";

interface TripMapViewerProps {
  tripId: string;
  height?: string;
  className?: string;
}

export default function TripMapViewer({
  tripId,
  height = "600px",
  className = "",
}: TripMapViewerProps) {
  const [mapUrl, setMapUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMap = async () => {
      try {
        setLoading(true);
        setError(null);

        const blob = await getTripMapVisualization(tripId);
        const url = blobToURL(blob);
        setMapUrl(url);
      } catch (err: any) {
        setError(err.response?.data?.error || "Failed to load map");
        console.error("Error loading trip map:", err);
      } finally {
        setLoading(false);
      }
    };

    if (tripId) {
      loadMap();
    }

    // Cleanup: revoke object URL when component unmounts
    return () => {
      if (mapUrl) {
        URL.revokeObjectURL(mapUrl);
      }
    };
  }, [tripId]);

  if (loading) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={`flex items-center justify-center bg-red-50 border border-red-200 rounded-lg ${className}`}
        style={{ height }}
      >
        <div className="text-center text-red-600">
          <svg
            className="w-12 h-12 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="font-semibold">Failed to load map</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <iframe
        src={mapUrl || ""}
        style={{ width: "100%", height, border: "none" }}
        className="rounded-lg shadow-lg"
        title="Trip Map Visualization"
      />
    </div>
  );
}
