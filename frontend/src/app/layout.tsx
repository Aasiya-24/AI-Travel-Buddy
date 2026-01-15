import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/contexts/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Travel Buddy - Smart Itinerary Planner | Plan Your Perfect Trip",
  description:
    "Let AI craft your dream travel itinerary in seconds. Smart recommendations, personalized experiences, and seamless planning for unforgettable adventures. Plan 50K+ trips to 150+ destinations.",
  keywords: [
    "AI travel planner",
    "itinerary planner",
    "travel buddy",
    "trip planner",
    "vacation planner",
    "smart travel",
    "AI itinerary",
  ],
  authors: [{ name: "AI Travel Buddy Team" }],
  openGraph: {
    title: "AI Travel Buddy - Smart Itinerary Planner",
    description:
      "Let AI craft your dream travel itinerary in seconds. Smart recommendations and personalized experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Travel Buddy - Smart Itinerary Planner",
    description: "Let AI craft your dream travel itinerary in seconds.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                if (theme === 'dark') document.documentElement.classList.add('dark');
              } catch (e) {}
            `,
          }}
        />
        <script
          src={`https://maps.googleapis.com/maps/api/js?key=${
            process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "YOUR_API_KEY"
          }`}
          async
          defer
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${montserrat.variable} antialiased`}
      >
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
