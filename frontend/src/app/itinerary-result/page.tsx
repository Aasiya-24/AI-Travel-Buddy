"use client";

import { motion } from "framer-motion";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Sparkles,
  Download,
  Share2,
} from "lucide-react";
import TripMapViewer from "@/components/TripMapViewer";
import { generateItinerary } from "@/services/ai.service";

function ItineraryResultContent() {
  const searchParams = useSearchParams();
  const [itinerary, setItinerary] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const destination = searchParams.get("destination") || "";
  const startDate = searchParams.get("startDate") || "";
  const endDate = searchParams.get("endDate") || "";
  const budget = searchParams.get("budget") || "";
  const travelers = searchParams.get("travelers") || "1";

  const handleGenerateItinerary = async () => {
    setLoading(true);
    try {
      const startDateObj = new Date(startDate);
      const endDateObj = new Date(endDate);
      const days =
        Math.ceil(
          (endDateObj.getTime() - startDateObj.getTime()) /
            (1000 * 60 * 60 * 24)
        ) + 1;

      const result = await generateItinerary({
        destination,
        days,
        interests: [],
        budget: budget as "low" | "medium" | "high" | "luxury",
        travelers: parseInt(travelers),
      });
      setItinerary(result);
    } catch (error) {
      console.error("Error generating itinerary:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F5] dark:bg-[#0A0A0A] border-2 border-[#E5E5E5] dark:border-[#333333] mb-6">
            <Sparkles className="w-4 h-4 text-[#000000] dark:text-[#FFFFFF]" />
            <span className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
              AI-Generated Itinerary
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
            Your Perfect Trip Plan
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-lg text-[#666666] dark:text-[#B0B0B0]">
            Customized itinerary for {destination}
          </p>
        </motion.div>

        {/* Trip Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
            Trip Summary
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
                <MapPin className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                  Destination
                </p>
                <p className="font-bold text-black dark:text-white">
                  {destination}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl">
                <Calendar className="w-6 h-6 text-[#000000] dark:text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                  Dates
                </p>
                <p className="font-bold text-black dark:text-white">
                  {new Date(startDate).toLocaleDateString()} -{" "}
                  {new Date(endDate).toLocaleDateString()}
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
                  ${budget}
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
                  {travelers}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Generate Button */}
        {!itinerary && !loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <motion.button
              onClick={handleGenerateItinerary}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-2xl font-bold text-lg shadow-2xl hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-all inline-flex items-center gap-3"
            >
              <Sparkles className="w-6 h-6" />
              Generate AI Itinerary
            </motion.button>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-12 text-center"
          >
            <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
              Creating Your Perfect Itinerary...
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Our AI is analyzing the best places, activities, and routes for
              you
            </p>
          </motion.div>
        )}

        {/* Itinerary Content */}
        {itinerary && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowMap(!showMap)}
                className="px-6 py-3 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-xl font-bold flex items-center gap-2 hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg"
              >
                <MapPin className="w-5 h-5" />
                {showMap ? "Hide Map" : "Show Map"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-xl font-bold flex items-center gap-2 hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-xl font-bold flex items-center gap-2 hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg"
              >
                <Share2 className="w-5 h-5" />
                Share Trip
              </motion.button>
            </div>

            {/* Map Viewer */}
            {showMap && itinerary.trip_id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 overflow-hidden"
              >
                <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                  Trip Map
                </h2>
                <TripMapViewer tripId={itinerary.trip_id} height="500px" />
              </motion.div>
            )}

            {/* Day by Day Itinerary */}
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-8">
                Day-by-Day Itinerary
              </h2>

              <div className="space-y-8">
                {itinerary.itinerary?.map((day: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-l-4 border-[#000000] dark:border-[#FFFFFF] pl-6 py-4"
                  >
                    <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                      Day {day.day}: {day.title}
                    </h3>

                    {day.activities && (
                      <div className="space-y-4">
                        {day.activities.map((activity: any, actIdx: number) => (
                          <div
                            key={actIdx}
                            className="bg-[#F5F5F5] dark:bg-[#0A0A0A] rounded-xl p-5 border-2 border-[#E5E5E5] dark:border-[#333333]"
                          >
                            <div className="flex items-start gap-4">
                              <div className="p-2 bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-lg">
                                <MapPin className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-lg font-bold text-black dark:text-white mb-2">
                                  {activity.name}
                                </h4>
                                <p className="text-[#666666] dark:text-[#B0B0B0] mb-2">
                                  {activity.description}
                                </p>
                                <div className="flex flex-wrap gap-4 text-sm">
                                  {activity.time && (
                                    <span className="text-[#000000] dark:text-[#FFFFFF] font-medium">
                                      ⏰ {activity.time}
                                    </span>
                                  )}
                                  {activity.duration && (
                                    <span className="text-[#000000] dark:text-[#FFFFFF] font-medium">
                                      ⏱️ {activity.duration}
                                    </span>
                                  )}
                                  {activity.cost && (
                                    <span className="text-[#000000] dark:text-[#FFFFFF] font-medium">
                                      💰 ${activity.cost}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function ItineraryResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#000000] dark:border-[#FFFFFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ItineraryResultContent />
    </Suspense>
  );
}
