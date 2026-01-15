"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Plane } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useEffect } from "react";

const pathVariants = {
  hidden: {
    opacity: 0,
    pathLength: 0,
  },
  visible: {
    opacity: 1,
    pathLength: 1,
    transition: {
      duration: 2,
      ease: "easeInOut" as const,
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeInOut" as const,
    },
  },
};

const iconVariants = {
  hidden: {
    scale: 0,
    rotate: -180,
    opacity: 0,
  },
  visible: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      duration: 1.5,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function Loader({ progress = 0 }: { progress?: number }) {
  const { theme } = useTheme();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, progress, {
      duration: 0.5,
      ease: "easeOut",
    });

    return controls.stop;
  }, [progress, count]);

  return (
    <motion.div
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden ${
        theme === "dark" ? "bg-[#000000]" : "bg-white"
      }`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated Plane Icon */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={iconVariants}
        className="mb-6"
      >
        <Plane
          className={`w-20 h-20 md:w-24 md:h-24 ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
          strokeWidth={1.5}
        />
      </motion.div>

      {/* Brand Text */}
      <motion.div
        variants={textVariants}
        initial="hidden"
        animate="visible"
        className="text-center mb-8"
      >
        <h1
          className={`font-(family-name:--font-cinzel) text-3xl md:text-5xl font-bold tracking-widest mb-2 ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          AASIYA
        </h1>
        <p
          className={`font-(family-name:--font-montserrat) text-sm md:text-base tracking-wider uppercase ${
            theme === "dark" ? "text-white/70" : "text-black/70"
          }`}
        >
          Your Journey Awaits
        </p>
      </motion.div>

      {/* Loading Progress - Circular Progress */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col items-center"
      >
        {/* Circular Progress */}
        <div className="relative w-32 h-32 md:w-40 md:h-40">
          {/* Background Circle */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}
              strokeWidth="8"
            />
            {/* Progress Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={theme === "dark" ? "#FFFFFF" : "#000000"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={283}
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </svg>
          
          {/* Percentage in Center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={`text-3xl md:text-4xl font-bold font-(family-name:--font-cinzel) ${
                theme === "dark" ? "text-white" : "text-black"
              }`}
            >
              <motion.span>{rounded}</motion.span>%
            </span>
          </div>
        </div>
        
        {/* Loading Text */}
        <motion.p
          className={`mt-4 text-sm md:text-base font-(family-name:--font-montserrat) ${
            theme === "dark" ? "text-white/70" : "text-black/70"
          }`}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Loading your experience...
        </motion.p>
      </motion.div>

      {/* Loading Dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="flex gap-2 mt-6"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full ${
              theme === "dark" ? "bg-white" : "bg-black"
            }`}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

