"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  MapPin,
  Star,
  DollarSign,
  Calendar,
  Users,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import {
  createAreaMap,
  blobToURL,
  geocodeAddress,
} from "@/services/map.service";

export default function DestinationDetailsPage() {
  const params = useParams();
  const destination = params?.name as string;

  const [mapUrl, setMapUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [radius, setRadius] = useState(10);

  useEffect(() => {
    if (destination) {
      loadDestinationMap();
    }
  }, [destination, radius]);

  const loadDestinationMap = async () => {
    setLoading(true);
    try {
      const decodedName = decodeURIComponent(destination);
      const coords = await geocodeAddress(decodedName);

      if (coords) {
        const blob = await createAreaMap(
          { lat: coords.latitude, lng: coords.longitude },
          radius,
          decodedName
        );
        const url = blobToURL(blob);
        setMapUrl(url);
      }
    } catch (error) {
      console.error("Error loading map:", error);
    } finally {
      setLoading(false);
    }
  };

  const decodedName = destination ? decodeURIComponent(destination) : "";

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Back Button */}
        <Link href="/explore">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Explore
          </motion.button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-black dark:text-white mb-4">
            {decodedName}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover everything this amazing destination has to offer
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-lg">
                <Star className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <span className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                Rating
              </span>
            </div>
            <div className="text-3xl font-black text-black dark:text-white">
              4.8/5
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-lg">
                <DollarSign className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <span className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                Budget
              </span>
            </div>
            <div className="text-3xl font-black text-black dark:text-white">
              $$
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-lg">
                <Calendar className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <span className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                Best Time
              </span>
            </div>
            <div className="text-xl font-black text-black dark:text-white">
              Apr-Oct
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-lg">
                <Users className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <span className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                Visitors
              </span>
            </div>
            <div className="text-xl font-bold text-black dark:text-white">
              10M+/yr
            </div>
          </div>
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-xl p-8 mb-12"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <h2 className="text-2xl font-bold text-black dark:text-white flex items-center gap-2">
              <MapPin className="w-6 h-6" />
              Interactive Map
            </h2>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Radius: {radius} km
              </label>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-32"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-96 bg-gray-100 dark:bg-gray-800 rounded-xl">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">
                  Loading map...
                </p>
              </div>
            </div>
          ) : mapUrl ? (
            <iframe
              src={mapUrl}
              className="w-full h-96 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333]"
              title={`Map of ${decodedName}`}
            />
          ) : (
            <div className="flex items-center justify-center h-96 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
              <p className="text-[#666666] dark:text-[#B0B0B0]">
                Unable to load map
              </p>
            </div>
          )}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            About {decodedName}
          </h2>
          <p className="text-[#666666] dark:text-[#B0B0B0] leading-relaxed mb-6">
            {decodedName} is a stunning destination that offers a perfect blend
            of culture, adventure, and relaxation. Whether you're seeking
            historic landmarks, vibrant nightlife, or natural beauty, this
            destination has something for everyone.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            <div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                Top Attractions
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Historic Landmarks
                </li>
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Cultural Museums
                </li>
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Local Markets
                </li>
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Scenic Viewpoints
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                Activities
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Guided City Tours
                </li>
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Food & Wine Tastings
                </li>
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Adventure Sports
                </li>
                <li className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0]">
                  <div className="w-2 h-2 bg-[#000000] dark:bg-[#FFFFFF] rounded-full"></div>
                  Photography Tours
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Link
            href={`/planner?destination=${encodeURIComponent(decodedName)}`}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-2xl font-bold text-lg shadow-2xl hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-all"
            >
              Plan Your Trip to {decodedName}
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
