"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Search, MapPin, Star } from "lucide-react";
import Link from "next/link";
import {
  getAllDestinations,
  searchDestinations,
} from "@/services/destination.service";

const categories = [
  "All",
  "Beach",
  "City",
  "Culture",
  "Nature",
  "Adventure",
  "Luxury",
];

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDestinations();
  }, []);

  useEffect(() => {
    if (searchQuery.length > 2) {
      handleSearch();
    } else if (searchQuery.length === 0) {
      loadDestinations();
    }
  }, [searchQuery]);

  const loadDestinations = async () => {
    try {
      setLoading(true);
      const data = await getAllDestinations();
      setDestinations(data.destinations || []);
      setError(null);
    } catch (err: any) {
      console.error("Error loading destinations:", err);
      setError(err.message || "Failed to load destinations");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const data = await searchDestinations({ query: searchQuery });
      setDestinations(data.destinations || []);
      setError(null);
    } catch (err: any) {
      console.error("Error searching destinations:", err);
      setError(err.message || "Failed to search destinations");
    } finally {
      setLoading(false);
    }
  };

  const filteredDestinations =
    selectedCategory === "All"
      ? destinations
      : destinations.filter(
          (dest) =>
            dest.categories?.includes(selectedCategory.toLowerCase()) ||
            dest.tags?.includes(selectedCategory)
        );

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
            Explore Destinations
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-lg text-[#666666] dark:text-[#B0B0B0]">
            Discover your next adventure from our curated collection
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666666] dark:text-[#B0B0B0]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations, cities, countries..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#1A1A1A] text-black dark:text-white placeholder:text-[#999999] focus:border-black dark:focus:border-white outline-none transition-colors"
            />
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 overflow-x-auto"
        >
          <div className="flex gap-3 pb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black shadow-lg"
                    : "bg-white dark:bg-[#1A1A1A] text-[#666666] dark:text-[#B0B0B0] border-2 border-[#E5E5E5] dark:border-[#333333] hover:border-black dark:hover:border-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">
                Loading destinations...
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-8">
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredDestinations.length === 0 && (
          <div className="text-center py-20">
            <MapPin className="w-20 h-20 text-gray-300 dark:text-gray-700 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-black dark:text-white mb-3">
              No destinations found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filters
            </p>
          </div>
        )}

        {/* Destinations Grid */}
        {!loading && !error && filteredDestinations.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest, idx) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * idx }}
                whileHover={{ y: -8 }}
                className="group bg-white dark:bg-[#1A1A1A] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden bg-[#F5F5F5] dark:bg-[#0A0A0A]">
                  {dest.images && dest.images[0] ? (
                    <Image
                      src={dest.images[0]}
                      alt={dest.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MapPin className="w-16 h-16 text-blue-600 dark:text-blue-400 opacity-50" />
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold">
                      {dest.rating || 4.5}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-2xl font-bold text-black dark:text-white mb-1">
                        {dest.name || dest.city}
                      </h3>
                      <div className="flex items-center gap-1 text-[#666666] dark:text-[#B0B0B0]">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{dest.country}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                        From
                      </div>
                      <div className="text-xl font-bold text-black dark:text-white">
                        ${dest.average_price || dest.price || "N/A"}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#666666] dark:text-[#B0B0B0] mb-4 line-clamp-2">
                    {dest.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {(dest.tags || dest.categories || [])
                      .slice(0, 3)
                      .map((tag: string, i: number) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 rounded-full bg-[#F5F5F5] dark:bg-[#0A0A0A] text-[#333333] dark:text-[#CCCCCC] capitalize"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>

                  <Link
                    href={`/destinations/${encodeURIComponent(
                      dest.name || dest.city
                    )}`}
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 rounded-xl bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black font-bold hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors"
                    >
                      Explore
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
