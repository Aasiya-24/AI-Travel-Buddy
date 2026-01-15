"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PlaceSearch from "@/components/PlaceSearch";
import RouteOptimizer from "@/components/RouteOptimizer";
import {
  geocodeAddress,
  reverseGeocode,
  calculateDistance,
  createAreaMap,
  blobToURL,
} from "@/services/map.service";
import { MapPin, Navigation, Ruler, Map as MapIcon } from "lucide-react";

export default function MapsPage() {
  const [activeTab, setActiveTab] = useState<
    "search" | "distance" | "route" | "area"
  >("search");

  // Search state
  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  // Distance state
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [distanceResult, setDistanceResult] = useState<any>(null);
  const [distanceLoading, setDistanceLoading] = useState(false);

  // Area map state
  const [areaCenter, setAreaCenter] = useState("");
  const [radius, setRadius] = useState(5);
  const [areaMapUrl, setAreaMapUrl] = useState<string | null>(null);
  const [areaLoading, setAreaLoading] = useState(false);

  const handlePlaceSelect = (place: any) => {
    setSelectedPlace(place);
  };

  const handleCalculateDistance = async () => {
    if (!origin || !destination) return;

    setDistanceLoading(true);
    try {
      const originCoords = await geocodeAddress(origin);
      const destCoords = await geocodeAddress(destination);

      if (originCoords && destCoords) {
        const result = await calculateDistance(
          { lat: originCoords.latitude, lng: originCoords.longitude },
          { lat: destCoords.latitude, lng: destCoords.longitude }
        );
        setDistanceResult(result);
      }
    } catch (error) {
      console.error("Distance calculation error:", error);
    } finally {
      setDistanceLoading(false);
    }
  };

  const handleCreateAreaMap = async () => {
    if (!areaCenter) return;

    setAreaLoading(true);
    try {
      const coords = await geocodeAddress(areaCenter);
      if (coords) {
        const blob = await createAreaMap(
          { lat: coords.latitude, lng: coords.longitude },
          radius,
          areaCenter
        );
        const url = blobToURL(blob);
        setAreaMapUrl(url);
      }
    } catch (error) {
      console.error("Area map error:", error);
    } finally {
      setAreaLoading(false);
    }
  };

  const tabs = [
    { id: "search", label: "Place Search", icon: MapPin },
    { id: "distance", label: "Distance Calculator", icon: Ruler },
    { id: "route", label: "Route Optimizer", icon: Navigation },
    { id: "area", label: "Area Map", icon: MapIcon },
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-350 mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
            Maps & Navigation
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-lg text-[#666666] dark:text-[#B0B0B0]">
            Explore places, calculate distances, and optimize routes
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black shadow-lg"
                    : "bg-white dark:bg-[#1A1A1A] text-[#666666] dark:text-[#B0B0B0] border-2 border-[#E5E5E5] dark:border-[#333333] hover:border-black dark:hover:border-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-2xl p-8 sm:p-10"
        >
          {activeTab === "search" && (
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                Search Places
              </h2>
              <PlaceSearch
                onPlaceSelect={handlePlaceSelect}
                placeholder="Search for cities, landmarks, hotels..."
                limit={10}
              />

              {selectedPlace && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-6 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-2xl border-2 border-[#E5E5E5] dark:border-[#333333]"
                >
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                    Selected Place
                  </h3>
                  <div className="space-y-2">
                    <p className="text-[#333333] dark:text-[#CCCCCC]">
                      <span className="font-bold">Name:</span>{" "}
                      {selectedPlace.display_name}
                    </p>
                    <p className="text-[#333333] dark:text-[#CCCCCC]">
                      <span className="font-bold">Coordinates:</span>{" "}
                      {selectedPlace.latitude.toFixed(4)},{" "}
                      {selectedPlace.longitude.toFixed(4)}
                    </p>
                    <p className="text-[#333333] dark:text-[#CCCCCC]">
                      <span className="font-bold">Type:</span>{" "}
                      {selectedPlace.type || "N/A"}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {activeTab === "distance" && (
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                Calculate Distance
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                    Origin
                  </label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g., Paris, France"
                    className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white placeholder:text-[#999999] focus:border-black dark:focus:border-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                    Destination
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., London, UK"
                    className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white placeholder:text-[#999999] focus:border-black dark:focus:border-white outline-none transition-colors"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCalculateDistance}
                  disabled={distanceLoading || !origin || !destination}
                  className="w-full py-4 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-xl font-bold hover:bg-[#333333] dark:hover:bg-[#E5E5E5] disabled:bg-[#CCCCCC] dark:disabled:bg-[#333333] transition-colors"
                >
                  {distanceLoading ? "Calculating..." : "Calculate Distance"}
                </motion.button>

                {distanceResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 p-6 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-2xl border-2 border-[#E5E5E5] dark:border-[#333333]"
                  >
                    <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                      Distance Results
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white dark:bg-[#1A1A1A] rounded-xl shadow-lg">
                        <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                          Kilometers
                        </p>
                        <p className="text-2xl font-black text-black dark:text-white">
                          {distanceResult.distance.kilometers.toFixed(2)} km
                        </p>
                      </div>
                      <div className="p-4 bg-white dark:bg-[#1A1A1A] rounded-xl shadow-lg">
                        <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                          Miles
                        </p>
                        <p className="text-2xl font-black text-black dark:text-white">
                          {distanceResult.distance.miles.toFixed(2)} mi
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {activeTab === "route" && (
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                Optimize Route
              </h2>
              <RouteOptimizer />
            </div>
          )}

          {activeTab === "area" && (
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                Create Area Map
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                    Location
                  </label>
                  <input
                    type="text"
                    value={areaCenter}
                    onChange={(e) => setAreaCenter(e.target.value)}
                    placeholder="e.g., Tokyo, Japan"
                    className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white placeholder:text-[#999999] focus:border-black dark:focus:border-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                    Radius (km): {radius}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCreateAreaMap}
                  disabled={areaLoading || !areaCenter}
                  className="w-full py-4 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-xl font-bold hover:bg-[#333333] dark:hover:bg-[#E5E5E5] disabled:bg-[#CCCCCC] dark:disabled:bg-[#333333] transition-colors"
                >
                  {areaLoading ? "Creating Map..." : "Create Area Map"}
                </motion.button>

                {areaMapUrl && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-6"
                  >
                    <iframe
                      src={areaMapUrl}
                      className="w-full h-96 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#333333]"
                      title="Area Map"
                    />
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
