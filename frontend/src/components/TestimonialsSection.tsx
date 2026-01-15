"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Travel Enthusiast",
    content:
      "This platform completely transformed how I plan my trips. The AI suggestions were spot-on and I discovered places I would have never found on my own!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Digital Nomad",
    content:
      "As someone who travels constantly, this tool saves me hours of research. The personalized itineraries match my travel style perfectly.",
    rating: 5,
  },
  {
    name: "Emma Williams",
    role: "Adventure Seeker",
    content:
      "The hidden gems feature is incredible! I've had the most authentic experiences thanks to these recommendations. Absolutely love it!",
    rating: 5,
  },
  {
    name: "David Rodriguez",
    role: "Family Traveler",
    content:
      "Planning family trips used to be stressful. Now it's easy and fun! The budget tracking feature is a game-changer for us.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 sm:px-10 lg:px-16 bg-[#F9F9F9] dark:bg-[#000000]">
      <div className="max-w-350 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-(family-name:--font-cinzel) font-black tracking-tight uppercase text-[#000000] dark:text-[#FFFFFF] mb-4"
          >
            WHAT OUR TRAVELERS SAY
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base text-[#666666] dark:text-[#B0B0B0] font-[family-name:var(--font-playfair-display)]"
          >
            Join thousands of happy travelers who have discovered their perfect
            journey
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, idx) => (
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
              onHoverStart={() => setHoveredIndex(idx)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative p-8 bg-[#FFFFFF] dark:bg-[#1A1A1A] rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
            >
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: hoveredIndex === idx ? 1.1 : 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-6 right-6 text-[#000000]/5 dark:text-[#FFFFFF]/5 text-6xl font-serif"
              >
                "
              </motion.div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                  >
                    <Star
                      size={20}
                      className="fill-[#000000] dark:fill-[#FFFFFF] text-[#000000] dark:text-[#FFFFFF]"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Content */}
              <p className="text-base text-[#333333] dark:text-[#CCCCCC] mb-6 leading-relaxed">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-[#000000] to-[#666666] dark:from-[#FFFFFF] dark:to-[#999999] flex items-center justify-center text-white dark:text-black font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#666666] dark:text-[#B0B0B0]">
                    {testimonial.role}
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
