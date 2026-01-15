"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import HeroSectionTwo from "@/components/HeroSectionTwo";
import FeaturesSection from "@/components/FeaturesSection";
import DestinationsSection from "@/components/DestinationsSection";
import MarqueeSection from "@/components/MarqueeSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Loader from "@/components/Loader";

export default function Home() {
  const [activeHero, setActiveHero] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Preload hero images
    const imagesToLoad = [
      "/hero/bg1light.png",
      "/hero/bg1dark.png",
      "/hero/hero1light.webp",
      "/hero/hero1dark.png",
      "/hero/bg2white.png",
      "/hero/bg2dark.png",
    ];

    let loadedCount = 0;
    const totalImages = imagesToLoad.length;

    const loadImage = (src: string) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          const progress = Math.round((loadedCount / totalImages) * 100);
          setLoadingProgress(progress);
          resolve(img);
        };
        img.onerror = () => {
          loadedCount++;
          const progress = Math.round((loadedCount / totalImages) * 100);
          setLoadingProgress(progress);
          resolve(null);
        };
        img.src = src;
      });
    };

    // Load all images
    Promise.all(imagesToLoad.map(loadImage))
      .then(() => {
        // Wait a minimum of 500ms after 100% for smooth experience
        setTimeout(() => {
          setLoaded(true);
        }, 500);
      })
      .catch(() => {
        // Even if images fail, show content
        setTimeout(() => {
          setLoaded(true);
        }, 1000);
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHero((prev) => (prev === 0 ? 1 : 0));
    }, 6000); // Switch every 6 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Intro Loader - Shows until hero sections are ready */}
      <AnimatePresence>
        {!loaded && <Loader key="loader" progress={loadingProgress} />}
      </AnimatePresence>

      <main
        className={`w-full ${
          !loaded ? "opacity-0" : "opacity-100"
        } transition-opacity duration-500`}
      >
        {/* Hero Container - Full Height */}
        <div className="relative h-screen w-full overflow-hidden">
          {/* Hero Section 1 */}
          <div
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              activeHero === 0
                ? "opacity-100 z-10 pointer-events-auto"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <HeroSection />
          </div>

          {/* Hero Section 2 */}
          <div
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              activeHero === 1
                ? "opacity-100 z-10 pointer-events-auto"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <HeroSectionTwo />
          </div>
        </div>

        {/* Content Sections */}
        <FeaturesSection />
        <DestinationsSection />
        <MarqueeSection />
        <TestimonialsSection />
      </main>
    </>
  );
}
