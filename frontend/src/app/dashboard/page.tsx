"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Trash2, Edit, Plus } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getTrips, deleteTrip, getTripStats } from "@/services/trip.service";
import type { Trip } from "@/services/trip.service";

export default function DashboardPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [stats, setStats] = useState({
    total_trips: 0,
    upcoming_trips: 0,
    completed_trips: 0,
    ongoing_trips: 0,
    total_destinations: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTripsAndStats();
  }, []);

  const loadTripsAndStats = async () => {
    try {
      setLoading(true);
      const [tripsData, statsData] = await Promise.all([
        getTrips(),
        getTripStats(),
      ]);
      setTrips(tripsData.trips);
      setStats(statsData);
      setError(null);
    } catch (err: any) {
      console.error("Error loading trips:", err);
      setError(err.message || "Failed to load trips");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrip = async (id: string) => {
    if (!confirm("Are you sure you want to delete this trip?")) return;

    try {
      await deleteTrip(id);
      setTrips(trips.filter((t) => t.id !== id));
      loadTripsAndStats();
    } catch (err: any) {
      console.error("Error deleting trip:", err);
      alert("Failed to delete trip");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "bg-green-500 text-white";
      case "completed":
        return "bg-blue-500 text-white";
      case "planned":
        return "bg-yellow-500 text-black";
      case "cancelled":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">
            Loading your trips...
          </p>
        </div>
      </div>
    );
  }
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-(family-name:--font-cinzel) text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-2">
                My Trips
              </h1>
              <p className="font-(family-name:--font-montserrat) text-lg text-[#666666] dark:text-[#B0B0B0]">
                Manage and explore your travel plans
              </p>
            </div>
            <Link href="/planner">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black font-bold flex items-center gap-2 hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Plan New Trip
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-6 mb-12"
        >
          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-black text-black dark:text-white mb-2">
              {stats.upcoming_trips}
            </div>
            <div className="text-sm text-[#666666] dark:text-[#B0B0B0]">
              Upcoming Trips
            </div>
          </div>
          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-black text-black dark:text-white mb-2">
              {stats.completed_trips}
            </div>
            <div className="text-sm text-[#666666] dark:text-[#B0B0B0]">
              Completed Trips
            </div>
          </div>
          <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-black text-black dark:text-white mb-2">
              {stats.total_trips}
            </div>
            <div className="text-sm text-[#666666] dark:text-[#B0B0B0]">
              Total Trips
            </div>
          </div>
        </motion.div>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-8"
          >
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && !error && trips.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <MapPin className="w-20 h-20 text-gray-300 dark:text-gray-700 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
              No trips yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Start planning your first adventure!
            </p>
            <Link href="/planner">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black font-bold flex items-center gap-2 mx-auto hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Plan Your First Trip
              </motion.button>
            </Link>
          </motion.div>
        )}

        {/* Trips Grid */}
        {trips.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip, idx) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * idx }}
                className="bg-white dark:bg-[#1A1A1A] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="relative h-48 overflow-hidden bg-[#F5F5F5] dark:bg-[#0A0A0A]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="w-16 h-16 text-[#000000] dark:text-[#FFFFFF] opacity-30" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${getStatusColor(
                        trip.status
                      )}`}
                    >
                      {trip.status}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                    {trip.destination}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-[#666666] dark:text-[#B0B0B0]">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(trip.start_date).toLocaleDateString()} -{" "}
                        {new Date(trip.end_date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#666666] dark:text-[#B0B0B0]">
                      <MapPin className="w-4 h-4" />
                      <span>Budget: {trip.budget || "Not set"}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link href={`/trips/${trip.id}`} className="flex-1">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3 rounded-xl bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black font-bold hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors"
                      >
                        View Details
                      </motion.button>
                    </Link>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0A0A0A] text-[#666666] dark:text-[#B0B0B0] hover:bg-[#E5E5E5] dark:hover:bg-[#1A1A1A] transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteTrip(trip.id)}
                      className="px-4 py-3 rounded-xl bg-[#F5F5F5] dark:bg-[#0A0A0A] text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
