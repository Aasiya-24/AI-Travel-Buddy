"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

const imageVariant = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      animate="show"
      className="relative min-h-screen w-full overflow-hidden bg-[#F2F0F1] dark:bg-[#000000] pt-[15vh] sm:pt-0"
    >
      {/* Background Layer - Minimal */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero/bg1light.png"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.5] grayscale dark:hidden"
        />
        <Image
          src="/hero/bg1dark.png"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.1] hidden dark:block"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-350 px-6 sm:px-10 lg:px-16 min-h-[85vh] sm:min-h-screen flex items-center">
        <div className="w-full grid lg:grid-cols-2 gap-8 sm:gap-12 items-center py-8 sm:py-0">
          {/* Text Content */}
          <motion.div
            variants={container}
            className="space-y-6 sm:space-y-8 lg:space-y-10"
          >
            {/* Headline */}
            <motion.h1
              variants={item}
              className="font-(family-name:--font-cinzel) font-black tracking-wider leading-[1.05] text-[clamp(2.5rem,7vw,5rem)] text-black dark:text-white drop-shadow-sm"
            >
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-block"
              >
                YOUR JOURNEY,
              </motion.span>
              <br className="mb-2 sm:mb-0" />
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="inline-block mt-2 sm:mt-0"
              >
                YOUR WAY
              </motion.span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={item}
              className="max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#666666] dark:text-[#B0B0B0] font-(family-name:--font-montserrat) font-light"
            >
              AI-powered itineraries crafted for your unique style. Explore
              destinations that speak to you.
            </motion.p>

            {/* CTA Button */}
            <Link href="/planner">
              <motion.button
                variants={item}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 sm:px-16 py-3 sm:py-4 rounded-full bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black text-sm sm:text-base font-medium hover:bg-[#333333] dark:hover:bg-[#CCCCCC] transition-colors"
              >
                Get Started
              </motion.button>
            </Link>
          </motion.div>

          {/* Hero Image */}
          <motion.div variants={imageVariant} className="relative z-10">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              whileHover={{ scale: 1.03, rotate: 2 }}
              className="relative h-87.5 sm:h-112.5 lg:h-162.5 rounded-3xl overflow-hidden cursor-pointer"
            >
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="w-full h-full"
              >
                <Image
                  src="/hero/hero1light.webp"
                  alt="Travel"
                  fill
                  priority
                  className="object-cover dark:hidden"
                />
                <Image
                  src="/hero/hero1dark.png"
                  alt="Travel"
                  fill
                  priority
                  className="object-cover hidden dark:block"
                />
              </motion.div>

              {/* Overlay Flash on Hover */}
              <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
