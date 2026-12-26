import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import AnalyticsConsent from "@/components/providers/AnalyticsConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://roofshield.in"),
  title: {
    default: "RoofShield Waterproofing Solutions | Noida, Ghaziabad & Delhi NCR",
    template: "%s | RoofShield",
  },
  description:
    "Advanced roof, terrace, wall seepage, basement, and industrial waterproofing engineering. Inspection-led diagnostics, elastomeric PU membranes, and PU injection grouting across Delhi NCR.",
  icons: {
    icon: "/images/roofshield-logo.png",
    apple: "/images/roofshield-logo.png",
  },
  authors: [{ name: "RoofShield Waterproofing Solutions" }],
  creator: "RoofShield Waterproofing Solutions",
  publisher: "RoofShield Waterproofing Solutions",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800 selection:bg-electric-500/20 selection:text-electric-700">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <Suspense fallback={null}><AnalyticsConsent /></Suspense>
      </body>
    </html>
  );
}
