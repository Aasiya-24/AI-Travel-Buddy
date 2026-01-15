"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Explore", href: "/explore" },
    { name: "Plan Trip", href: "/planner" },
    { name: "My Trips", href: "/dashboard" },
    { name: "Maps", href: "/maps" },
    { name: "Features", href: "#features" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FFFFFF]/95 dark:bg-[#000000]/95 backdrop-blur-md py-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-350 mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="z-50">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-2xl font-extrabold tracking-tight uppercase text-[#000000] dark:text-[#FFFFFF]"
          >
            TRAVELBUDDY
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
            >
              <Link
                href={link.href}
                className="text-sm font-medium text-[#666666] dark:text-[#B0B0B0] hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors relative group"
              >
                <motion.span whileHover={{ y: -2 }} className="inline-block">
                  {link.name}
                </motion.span>
                <motion.span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#000000] dark:bg-[#FFFFFF] group-hover:w-full transition-all duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden md:flex items-center gap-4"
        >
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-full bg-[#F5F5F5] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#FFFFFF] hover:bg-[#E5E5E5] dark:hover:bg-[#2A2A2A] transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm font-medium text-[#000000] dark:text-[#FFFFFF] hover:opacity-60 transition-opacity"
            >
              Log in
            </motion.button>
          </Link>
          <Link href="/planner">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-full bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black text-sm font-medium hover:bg-[#333333] dark:hover:bg-[#CCCCCC] transition-colors"
            >
              Start Planning
            </motion.button>
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 p-2 text-[#000000] dark:text-[#FFFFFF]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-0 bg-[#FFFFFF] dark:bg-[#000000] z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
            >
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-sans font-bold uppercase text-[#000000] dark:text-[#FFFFFF]"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                className="flex flex-col gap-4 w-full px-10 pt-8"
              >
                {/* Theme Toggle for Mobile */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleTheme}
                  className="w-full py-4 text-center border-2 border-[#000000] dark:border-[#FFFFFF] rounded-full text-[#000000] dark:text-[#FFFFFF] font-medium flex items-center justify-center gap-2"
                >
                  {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                  {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </motion.button>
                <Link href="/login" className="w-full">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-4 text-center border-2 border-[#000000] dark:border-[#FFFFFF] rounded-full text-[#000000] dark:text-[#FFFFFF] font-medium"
                  >
                    Log in
                  </motion.button>
                </Link>
                <Link href="/planner" className="w-full">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-4 text-center bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black rounded-full font-medium"
                  >
                    Start Planning
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
