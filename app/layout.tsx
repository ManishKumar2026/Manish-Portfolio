import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export const metadata: Metadata = {
  metadataBase: process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : undefined,
  title: "Manish Kumar — AI/ML Engineer",
  description:
    "Portfolio of Manish Kumar, AI/ML Engineer building with Python, data analysis, machine learning, and FastAPI.",
  keywords: [
    "Manish Kumar",
    "AI/ML Engineer",
    "Python",
    "Data Analysis",
    "Machine Learning",
    "FastAPI",
    "Kavach AI",
    "Netflix Analysis",
    "Lokmanya Tilak College of Engineering",
  ],
  authors: [{ name: "Manish Kumar" }],
  openGraph: {
    title: "Manish Kumar — AI/ML Engineer",
    description:
      "Portfolio of Manish Kumar, AI/ML Engineer building with Python, data analysis, machine learning, and FastAPI.",
    siteName: "Manish Kumar",
    type: "website",
    images: [
      {
        url: "/images/profile.jpg",
        width: 800,
        height: 800,
        alt: "Manish Kumar — AI/ML Engineer",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-obsidian text-bone min-h-screen antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
