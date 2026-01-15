"use client";

import { motion } from "framer-motion";
import { Sparkles, Map, Wallet, Clock, Globe, Compass } from "lucide-react";

const features = [
  {
    title: "AI-Powered Itineraries",
    description:
      "Generates personalized day-by-day plans based on your interests, pace, and budget in seconds.",
    icon: Sparkles,
    className:
      "lg:col-span-2 lg:row-span-2 bg-[#000000] text-[#FFFFFF] dark:bg-[#FFFFFF] dark:text-[#000000]",
    iconClassName: "text-[#FFFFFF] dark:text-[#000000]",
  },
  {
    title: "Hidden Gems",
    description:
      "Discover local secrets and off-the-beaten-path locations that standard guides measure.",
    icon: Compass,
    className:
      "bg-[#F9F9F9] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#FFFFFF]",
    iconClassName: "text-[#000000] dark:text-[#FFFFFF]",
  },
  {
    title: "Smart Budgeting",
    description:
      "Real-time cost estimation and expense tracking to keep your finances in check.",
    icon: Wallet,
    className:
      "bg-[#F9F9F9] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#FFFFFF]",
    iconClassName: "text-[#000000] dark:text-[#FFFFFF]",
  },
  {
    title: "Live Updates",
    description:
      "Get instant alerts for flight changes, weather shifts, and traffic delays.",
    icon: Clock,
    className:
      "lg:col-span-2 bg-[#F9F9F9] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#FFFFFF]",
    iconClassName: "text-[#000000] dark:text-[#FFFFFF]",
  },
];

export default function FeaturesSection() {
  return (
    <section
      className="py-24 px-6 sm:px-10 lg:px-16 bg-[#FFFFFF] dark:bg-[#000000]"
      id="features"
    >
      <div className="max-w-1400px mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 space-y-4 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-(family-name:--font-cinzel) font-black tracking-tight text-[#000000] dark:text-[#FFFFFF] leading-tight uppercase"
          >
            WHY CHOOSE US
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl mx-auto text-base text-[#666666] dark:text-[#B0B0B0] font-[family-name:var(--font-playfair-display)]"
          >
            Our AI analyzes millions of data points to craft the perfect journey
            for you, handling the logistics so you can focus on the experience.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(200px,auto)]">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`
                group relative p-8 rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl
                ${feature.className}
              `}
            >
              <div className="relative z-10 h-full flex flex-col justify-between gap-6">
                <div
                  className={`p-3 w-fit rounded-full bg-white/10 dark:bg-black/5 ${feature.iconClassName}`}
                >
                  <feature.icon size={28} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl font-sans font-bold">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base opacity-70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
