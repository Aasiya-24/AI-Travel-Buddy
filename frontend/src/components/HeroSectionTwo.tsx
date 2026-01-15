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
  hidden: { opacity: 0, x: -40 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function HeroSectionTwo() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="relative min-h-screen w-full overflow-hidden bg-[#F9F9F9] dark:bg-[#000000]"
    >
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-350 px-6 sm:px-10 lg:px-16 min-h-screen flex items-center">
        {/* Background Layer - Minimal */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero/bg2white.png"
            alt=""
            fill
            priority
            className="object-cover opacity-[0.5] dark:hidden"
          />
          <Image
            src="/hero/bg2dark.png"
            alt=""
            fill
            priority
            className="object-cover opacity-[0.3] hidden dark:block"
          />
        </div>
        <div className="w-full grid gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={container}
            className="space-y-8 sm:space-y-10 text-center flex flex-col items-center"
          >
            {/* Headline */}
            <motion.h1
              variants={item}
              className="font-(family-name:--font-cinzel) font-black tracking-wider leading-[1.05] text-[clamp(2.5rem,7vw,5rem)] text-black dark:text-white drop-shadow-sm"
            >
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-block"
              >
                EXPLORE
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="inline-block"
              >
                THE WORLD
              </motion.span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={item}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#111111] dark:text-[#F0F0F0] font-(family-name:--font-montserrat) font-medium"
            >
              Personalized adventures tailored to your dreams. Where will you go
              next?
            </motion.p>

            {/* CTA Button */}
            <Link href="/explore">
              <motion.button
                variants={item}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-16 py-4 rounded-full bg-[#000000] text-white dark:bg-[#FFFFFF] dark:text-black text-base font-bold hover:bg-[#333333] dark:hover:bg-[#E5E5E5] transition-colors shadow-xl z-5"
              >
                Start Exploring
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
