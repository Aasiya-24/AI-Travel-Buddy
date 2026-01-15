"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { getFeaturedDestinations } from "@/services/destination.service";
import { MapPin } from "lucide-react";

interface Destination {
  id: string;
  name: string;
  description?: string;
  images?: string[];
  average_price?: number;
  rating?: number;
  categories?: string[];
  tags?: string[];
}

const DestinationCard = ({ dest }: { dest: Destination }) => {
  return (
    <motion.div
      initial={{ filter: "grayscale(0%)" }}
      whileInView={{ filter: "grayscale(0%)" }}
      whileHover={{ filter: "grayscale(0%)" }}
      animate={{ filter: "grayscale(0%)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      viewport={{ once: false, amount: "all" }}
      className="inline-block w-80 mr-24 shrink-0"
      style={{ filter: "grayscale(0%)" }}
    >
      <div className="relative h-125 w-full rounded-2xl overflow-hidden group cursor-pointer">
        {dest.images && dest.images[0] ? (
          <Image
            src={dest.images[0]}
            alt={dest.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[#F5F5F5] dark:bg-[#0A0A0A] flex items-center justify-center">
            <MapPin className="w-16 h-16 text-[#CCCCCC] dark:text-[#333333]" />
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
          <div className="flex justify-between items-start mb-3">
            <div className="flex gap-2 flex-wrap">
              {(dest.tags || dest.categories)?.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-wider bg-white/30 backdrop-blur-md px-2 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            {dest.average_price && (
              <span className="font-bold bg-white/30 backdrop-blur-md px-3 py-1 rounded-full text-xs">
                ${dest.average_price}
              </span>
            )}
          </div>
          <h3 className="text-3xl font-bold mb-1">{dest.name}</h3>
          {dest.rating && (
            <p className="text-white/80 font-normal tracking-wide text-sm">
              ⭐ {dest.rating.toFixed(1)}
            </p>
          )}
        </div>
      </div>
      <h2 className="text-center mt-4 text-xl font-medium text-[#000000] dark:text-[#FFFFFF]">
        {dest.name}
      </h2>
    </motion.div>
  );
};

export default function DestinationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const data = await getFeaturedDestinations();
        setDestinations(data.destinations || data || []);
      } catch (error) {
        console.error("Error loading destinations:", error);
        setDestinations([]);
      } finally {
        setLoading(false);
      }
    };

    loadDestinations();
  }, []);

  useLayoutEffect(() => {
    // Auto-scroll animation (optional - can be removed if you prefer manual scroll)
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollSpeed = 0.5;

    const autoScroll = () => {
      scrollAmount += scrollSpeed;
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollAmount;

        // Reset when reaching end
        if (
          scrollAmount >=
          scrollContainer.scrollWidth - scrollContainer.clientWidth
        ) {
          scrollAmount = 0;
        }
      }
    };

    const intervalId = setInterval(autoScroll, 30);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#FFFFFF] dark:bg-[#000000]"
    >
      <div className="lg:flex lg:items-start">
        {/* Fixed Title on Left (Desktop) / Top (Mobile) */}
        <div className="lg:sticky lg:top-0 lg:left-0 lg:w-[35%] lg:min-h-screen bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] flex flex-col lg:justify-start lg:pt-24 justify-center p-6 sm:p-10 lg:p-16 z-10">
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-(family-name:--font-cinzel) text-4xl sm:text-5xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight"
          >
            Popular
            <br />
            Spots
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-[family-name:var(--font-playfair-display)] text-base sm:text-lg leading-relaxed text-[#666666] dark:text-[#B0B0B0] mb-6"
          >
            Discover breathtaking destinations curated for unforgettable
            experiences. From serene beaches to vibrant cities, find your next
            adventure.
          </motion.p>
          <Link href="/explore">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="mt-2 px-8 sm:px-12 py-3 rounded-full bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black text-sm sm:text-base font-bold hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-lg inline-flex items-center gap-2 w-fit"
            >
              View All Destinations
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.button>
          </Link>
        </div>

        {/* Horizontal Scroll Cards on Right (Desktop) / Below (Mobile) */}
        <div className="w-full lg:w-[65%] min-h-[60vh] lg:min-h-screen flex items-center py-12 lg:py-24">
          {loading ? (
            <div className="w-full flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-[#000000] dark:border-[#FFFFFF] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : destinations.length === 0 ? (
            <div className="w-full flex items-center justify-center">
              <p className="text-[#666666] dark:text-[#B0B0B0]">
                No destinations available
              </p>
            </div>
          ) : (
            <div
              ref={scrollContainerRef}
              className="flex gap-0 overflow-x-scroll scrollbar-hide pl-6 sm:pl-10 lg:pl-12 pr-6 sm:pr-10 lg:pr-0"
              style={{ scrollBehavior: "smooth" }}
            >
              {destinations.map((dest) => (
                <DestinationCard key={dest.id} dest={dest} />
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
