import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#F9F9F9] dark:bg-[#000000] border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
      <div className="max-w-350 mx-auto px-6 sm:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-(family-name:--font-cinzel) text-2xl font-black uppercase tracking-tight text-[#000000] dark:text-[#FFFFFF]">
                TRAVELBUDDY
              </span>
            </Link>
            <p className="text-[#666666] dark:text-[#B0B0B0] leading-relaxed max-w-sm font-[family-name:var(--font-playfair-display)]">
              Crafting personalized itineraries with the precision of AI and the
              passion of a local guide. Experience the world, your way.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E5E5E5] dark:bg-[#1A1A1A] text-[#666666] dark:text-[#B0B0B0] hover:bg-[#000000] hover:text-white dark:hover:bg-[#FFFFFF] dark:hover:text-black transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-bold text-[#000000] dark:text-[#FFFFFF] mb-6 uppercase text-sm">
              Explore
            </h4>
            <ul className="space-y-4">
              {[
                "Destinations",
                "Featured Trips",
                "Travel Guides",
                "Community",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-[#666666] dark:text-[#B0B0B0] hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-[#000000] dark:text-[#FFFFFF] mb-6 uppercase text-sm">
              Company
            </h4>
            <ul className="space-y-4">
              {["About Us", "Careers", "Press", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-[#666666] dark:text-[#B0B0B0] hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-[#000000] dark:text-[#FFFFFF] mb-6 uppercase text-sm">
              Stay Updated
            </h4>
            <p className="text-[#666666] dark:text-[#B0B0B0] mb-4 text-sm">
              Subscribe to get the latest travel updates and exclusive offers.
            </p>
            <form className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-full bg-[#FFFFFF] dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#2A2A2A] focus:outline-none focus:ring-2 focus:ring-[#000000] dark:focus:ring-[#FFFFFF] transition-all text-sm text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#999999] dark:placeholder:text-[#666666]"
                />
              </div>
              <button
                type="button"
                className="p-3 rounded-full bg-[#000000] dark:bg-[#FFFFFF] text-white dark:text-black hover:bg-[#333333] dark:hover:bg-[#CCCCCC] transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#999999] dark:text-[#666666]">
          <p>© {new Date().getFullYear()} TravelBuddy. All rights reserved.</p>
          <div className="flex gap-8">
            <Link
              href="#"
              className="hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
