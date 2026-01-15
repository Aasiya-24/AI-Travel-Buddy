"use client";

import { useEffect, useRef } from "react";

interface Location {
  position: { lat: number; lng: number };
  title: string;
}

interface GoogleMapComponentProps {
  locations: Location[];
  zoom?: number;
}

export default function GoogleMapComponent({
  locations,
  zoom = 13,
}: GoogleMapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = new google.maps.Map(mapRef.current, {
        center: locations[0]?.position || { lat: 48.8566, lng: 2.3522 },
        zoom: zoom,
        styles: [
          {
            featureType: "all",
            elementType: "geometry",
            stylers: [{ color: "#f5f5f5" }],
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#c9e6ff" }],
          },
          {
            featureType: "road",
            elementType: "geometry",
            stylers: [{ color: "#ffffff" }],
          },
        ],
      });
    }

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];

    // Add markers
    locations.forEach((location, index) => {
      const marker = new google.maps.Marker({
        position: location.position,
        map: mapInstanceRef.current,
        title: location.title,
        label: {
          text: `${index + 1}`,
          color: "white",
          fontSize: "14px",
          fontWeight: "bold",
        },
        animation: google.maps.Animation.DROP,
      });

      const infoWindow = new google.maps.InfoWindow({
        content: `<div style="padding: 8px; color: black; font-weight: bold;">${location.title}</div>`,
      });

      marker.addListener("click", () => {
        infoWindow.open(mapInstanceRef.current, marker);
      });

      markersRef.current.push(marker);
    });

    // Fit bounds to show all markers
    if (locations.length > 1) {
      const bounds = new google.maps.LatLngBounds();
      locations.forEach((location) => {
        bounds.extend(location.position);
      });
      mapInstanceRef.current?.fitBounds(bounds);
    }
  }, [locations, zoom]);

  return (
    <div className="w-full h-full relative">
      <div ref={mapRef} className="w-full h-full rounded-2xl" />
    </div>
  );
}
