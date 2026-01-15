"use client";

import { motion } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Clock,
  DollarSign,
  Navigation,
  Download,
  Share2,
} from "lucide-react";
import GoogleMapComponent from "@/components/GoogleMapComponent";
import { getTripById } from "@/services/trip.service";

interface Activity {
  time: string;
  title: string;
  description: string;
  location: { lat: number; lng: number };
}

interface Day {
  day: number;
  title: string;
  activities: Activity[];
}

interface ItineraryData {
  destination: string;
  duration: string;
  budget: string;
  days: Day[];
}

function ItineraryContent() {
  const searchParams = useSearchParams();
  const tripId = searchParams.get("trip");

  const [selectedDay, setSelectedDay] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [itineraryData, setItineraryData] = useState<ItineraryData | null>(
    null
  );

  useEffect(() => {
    const loadItinerary = async () => {
      if (!tripId) {
        setError("No trip ID provided");
        setLoading(false);
        return;
      }

      try {
        const { trip } = await getTripById(tripId);

        // Calculate duration
        const startDate = new Date(trip.start_date);
        const endDate = new Date(trip.end_date);
        const days = Math.ceil(
          (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        // Transform trip data to itinerary format
        const itinerary: ItineraryData = {
          destination: trip.destination,
          duration: `${days} Days`,
          budget: `$${trip.total_cost || "N/A"}`,
          days: trip.itinerary || [],
        };

        setItineraryData(itinerary);
      } catch (err: any) {
        console.error("Error loading itinerary:", err);
        setError(err.message || "Failed to load itinerary");
      } finally {
        setLoading(false);
      }
    };

    loadItinerary();
  }, [tripId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#000000] dark:border-[#FFFFFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !itineraryData) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#666666] dark:text-[#B0B0B0] mb-4">
            {error || "No itinerary data available"}
          </p>
          <Link
            href="/dashboard"
            className="text-black dark:text-white underline"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!itineraryData.days || itineraryData.days.length === 0) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#666666] dark:text-[#B0B0B0] mb-4">
            No itinerary days available for this trip.
          </p>
          <Link
            href="/dashboard"
            className="text-black dark:text-white underline"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-5xl font-black text-black dark:text-white mb-2">
                Your Trip to {itineraryData.destination}
              </h1>
              <div className="flex flex-wrap gap-4 text-[#666666] dark:text-[#B0B0B0]">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{itineraryData.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  <span>{itineraryData.budget}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl bg-white dark:bg-[#1A1A1A] border-2 border-[#E5E5E5] dark:border-[#333333] text-black dark:text-white font-medium flex items-center gap-2 hover:border-black dark:hover:border-white transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-xl bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black font-bold flex items-center gap-2 hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Itinerary Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Day Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {itineraryData.days.map((day, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDay(idx)}
                  className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                    selectedDay === idx
                      ? "bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black shadow-lg"
                      : "bg-white dark:bg-[#1A1A1A] text-[#666666] dark:text-[#B0B0B0] border-2 border-[#E5E5E5] dark:border-[#333333]"
                  }`}
                >
                  Day {day.day}
                </button>
              ))}
            </div>

            {/* Activities */}
            <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-6 sm:p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                {itineraryData.days[selectedDay].title}
              </h2>

              <div className="space-y-6">
                {itineraryData.days[selectedDay].activities.map(
                  (activity, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="flex gap-4 pb-6 border-b-2 border-[#F5F5F5] dark:border-[#0A0A0A] last:border-0"
                    >
                      <div className="flex-shrink-0 w-20 text-sm font-bold text-[#666666] dark:text-[#B0B0B0]">
                        {activity.time}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-lg font-bold text-black dark:text-white">
                            {activity.title}
                          </h3>
                          <Navigation className="w-5 h-5 text-[#666666] dark:text-[#B0B0B0] cursor-pointer hover:text-black dark:hover:text-white transition-colors" />
                        </div>
                        <p className="text-[#666666] dark:text-[#B0B0B0] text-sm mb-2">
                          {activity.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-[#999999]">
                          <MapPin className="w-3 h-3" />
                          <span>View on map</span>
                        </div>
                      </div>
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:sticky lg:top-24 h-[500px] lg:h-[calc(100vh-8rem)]"
          >
            <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl overflow-hidden shadow-lg h-full">
              <GoogleMapComponent
                locations={itineraryData.days[selectedDay].activities.map(
                  (activity) => ({
                    position: activity.location,
                    title: activity.title,
                  })
                )}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ItineraryPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#000000] dark:border-[#FFFFFF] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ItineraryContent />
    </Suspense>
  );
}
