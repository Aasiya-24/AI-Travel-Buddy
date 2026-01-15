"use client";

import { motion } from "framer-motion";

const quotes = [
  "EXPLORE THE WORLD",
  "FIND YOUR ADVENTURE",
  "TRAVEL WITH PURPOSE",
  "DISCOVER NEW HORIZONS",
];

export default function MarqueeSection() {
  return (
    <section className="py-32 bg-[#000000] dark:bg-[#FFFFFF] overflow-hidden relative">
      <div className="flex flex-col gap-8">
        {quotes.map((quote, idx) => (
          <div key={idx} className="relative flex overflow-hidden">
            <motion.div
              initial={{ x: idx % 2 === 0 ? 0 : "-50%" }}
              animate={{ x: idx % 2 === 0 ? "-50%" : 0 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex shrink-0 gap-8"
            >
              {[...Array(4)].map((_, i) => (
                <h2
                  key={i}
                  className="text-6xl md:text-8xl lg:text-9xl font-(family-name:--font-cinzel) font-black tracking-tighter text-[#FFFFFF] dark:text-[#000000] whitespace-nowrap"
                  style={{
                    WebkitTextStroke: "2px currentColor",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {quote}
                </h2>
              ))}
            </motion.div>
            <motion.div
              initial={{ x: idx % 2 === 0 ? 0 : "-50%" }}
              animate={{ x: idx % 2 === 0 ? "-50%" : 0 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex shrink-0 gap-8"
              aria-hidden="true"
            >
              {[...Array(4)].map((_, i) => (
                <h2
                  key={i}
                  className="text-6xl md:text-8xl lg:text-9xl font-(family-name:--font-cinzel) font-black tracking-tighter text-[#FFFFFF] dark:text-[#000000] whitespace-nowrap"
                  style={{
                    WebkitTextStroke: "2px currentColor",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {quote}
                </h2>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
