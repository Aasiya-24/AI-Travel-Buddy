"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Calendar,
  MapPin,
  DollarSign,
  Users,
  ArrowLeft,
  Map,
} from "lucide-react";
import Link from "next/link";
import TripMapViewer from "@/components/TripMapViewer";
import { getTripById } from "@/services/trip.service";

export default function TripDetailsPage() {
  const params = useParams();
  const tripId = params?.id as string;

  const [trip, setTrip] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (tripId) {
      loadTrip();
    }
  }, [tripId]);

  const loadTrip = async () => {
    try {
      setLoading(true);
      const data = await getTripById(tripId);
      setTrip(data);
    } catch (error) {
      console.error("Error loading trip:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#000000] dark:border-[#FFFFFF] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#666666] dark:text-[#B0B0B0]">
            Loading trip details...
          </p>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-[#666666] dark:text-[#B0B0B0]">
            Trip not found
          </p>
          <Link
            href="/dashboard"
            className="text-[#000000] dark:text-[#FFFFFF] hover:underline mt-4 inline-block"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-350 mx-auto px-6 sm:px-10 lg:px-16">
        {/* Back Button */}
        <Link href="/dashboard">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-[#666666] dark:text-[#B0B0B0] hover:text-black dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to My Trips
          </motion.button>
        </Link>

        {/* Trip Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-xl p-8 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-black dark:text-white mb-2">
                {trip.destination || "Trip Details"}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {trip.description || "Your amazing journey"}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMap(!showMap)}
              className="px-6 py-3 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-xl font-bold flex items-center gap-2 hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg"
            >
              <Map className="w-5 h-5" />
              {showMap ? "Hide Map" : "Show Map"}
            </motion.button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
                <Calendar className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                  Start Date
                </p>
                <p className="font-bold text-black dark:text-white">
                  {trip.start_date
                    ? new Date(trip.start_date).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
                <Calendar className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                  End Date
                </p>
                <p className="font-bold text-black dark:text-white">
                  {trip.end_date
                    ? new Date(trip.end_date).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
                <DollarSign className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                  Budget
                </p>
                <p className="font-bold text-black dark:text-white">
                  ${trip.budget || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
                <Users className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                  Travelers
                </p>
                <p className="font-bold text-black dark:text-white">
                  {trip.travelers || 1}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trip Map */}
        {showMap && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-xl p-8 mb-8 overflow-hidden"
          >
            <h2 className="text-2xl font-bold text-black dark:text-white mb-6 flex items-center gap-2">
              <MapPin className="w-6 h-6" />
              Trip Map
            </h2>
            <TripMapViewer tripId={tripId} height="500px" />
          </motion.div>
        )}

        {/* Itinerary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            Day-by-Day Itinerary
          </h2>

          {trip.itinerary && trip.itinerary.length > 0 ? (
            <div className="space-y-6">
              {trip.itinerary.map((day: any, index: number) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-600 pl-6 py-4"
                >
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
                    Day {day.day}: {day.title}
                  </h3>

                  {day.activities && day.activities.length > 0 && (
                    <div className="space-y-3">
                      {day.activities.map((activity: any, actIdx: number) => (
                        <div
                          key={actIdx}
                          className="bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl p-4 border border-[#E5E5E5] dark:border-[#333333]"
                        >
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-[#000000] dark:text-[#FFFFFF] mt-1 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="font-bold text-black dark:text-white mb-1">
                                {activity.name || activity.title}
                              </p>
                              {activity.description && (
                                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                                  {activity.description}
                                </p>
                              )}
                              {activity.time && (
                                <p className="text-sm text-[#000000] dark:text-[#FFFFFF] font-medium mt-2">
                                  {activity.time}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-[#CCCCCC] dark:text-[#333333] mx-auto mb-4" />
              <p className="text-[#666666] dark:text-[#B0B0B0]">
                No itinerary details available yet
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
