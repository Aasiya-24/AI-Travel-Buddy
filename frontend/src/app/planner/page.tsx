"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, Users, DollarSign, MapPin, Sparkles } from "lucide-react";
import PlaceSearch from "@/components/PlaceSearch";

export default function TripPlannerPage() {
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "1",
    budget: "",
    interests: [] as string[],
    coordinates: null as { lat: number; lng: number } | null,
  });

  const [showSearch, setShowSearch] = useState(false);

  const interests = [
    "Adventure",
    "Culture",
    "Food",
    "Nature",
    "Beach",
    "Shopping",
    "History",
    "Nightlife",
  ];

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Trip plan:", formData);

    // Create query params
    const params = new URLSearchParams({
      destination: formData.destination,
      startDate: formData.startDate,
      endDate: formData.endDate,
      travelers: formData.travelers,
      budget: formData.budget,
      interests: formData.interests.join(","),
    });

    // Navigate to itinerary result page
    window.location.href = `/itinerary-result?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] dark:bg-[#000000] pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F5] dark:bg-[#0A0A0A] border-2 border-[#E5E5E5] dark:border-[#333333] mb-6">
            <Sparkles className="w-4 h-4 text-[#000000] dark:text-[#FFFFFF]" />
            <span className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
              AI-Powered Trip Planning
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white mb-4">
            Plan Your Perfect Trip
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-lg text-[#666666] dark:text-[#B0B0B0] max-w-2xl mx-auto">
            Tell us your preferences, and our AI will create a personalized
            itinerary just for you
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#1A1A1A] rounded-3xl shadow-2xl p-8 sm:p-10 space-y-8"
        >
          {/* Destination */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
              <MapPin className="w-5 h-5" />
              Where do you want to go?
            </label>
            <div className="relative">
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => {
                  setFormData({ ...formData, destination: e.target.value });
                  setShowSearch(e.target.value.length > 2);
                }}
                onFocus={() => setShowSearch(formData.destination.length > 2)}
                placeholder="e.g., Paris, Bali, Tokyo"
                className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white placeholder:text-[#999999] focus:border-black dark:focus:border-white outline-none transition-colors text-lg"
                required
              />
              {showSearch && (
                <div className="absolute top-full left-0 right-0 mt-2 z-10">
                  <PlaceSearch
                    onPlaceSelect={(place) => {
                      setFormData({
                        ...formData,
                        destination: place.display_name || "",
                        coordinates: {
                          lat: place.latitude,
                          lng: place.longitude,
                        },
                      });
                      setShowSearch(false);
                    }}
                    placeholder="Search destinations..."
                    limit={5}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Dates */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                <Calendar className="w-5 h-5" />
                Start Date
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                required
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                <Calendar className="w-5 h-5" />
                End Date
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Travelers & Budget */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                <Users className="w-5 h-5" />
                Number of Travelers
              </label>
              <select
                value={formData.travelers}
                onChange={(e) =>
                  setFormData({ ...formData, travelers: e.target.value })
                }
                className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white focus:border-black dark:focus:border-white outline-none transition-colors"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Traveler" : "Travelers"}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-3">
                <DollarSign className="w-5 h-5" />
                Budget (USD)
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
                placeholder="e.g., 3000"
                className="w-full px-4 py-4 rounded-xl border-2 border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#0A0A0A] text-black dark:text-white placeholder:text-[#999999] focus:border-black dark:focus:border-white outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="block text-sm font-bold text-[#333333] dark:text-[#CCCCCC] mb-4">
              What are your interests? (Select all that apply)
            </label>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all ${
                    formData.interests.includes(interest)
                      ? "bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black shadow-lg"
                      : "bg-[#F5F5F5] dark:bg-[#0A0A0A] text-[#666666] dark:text-[#B0B0B0] border-2 border-[#E5E5E5] dark:border-[#333333] hover:border-black dark:hover:border-white"
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-5 rounded-xl bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black font-bold text-lg shadow-2xl hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Generate AI Itinerary
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}
