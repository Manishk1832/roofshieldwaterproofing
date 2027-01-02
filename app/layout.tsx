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
  metadataBase: new URL("https://roofshieldwaterproofing.com"),
  title: {
    default: "RoofShield Waterproofing Solutions | Noida, Ghaziabad & Delhi NCR",
    template: "%s | RoofShield",
  },
  description:
    "Advanced roof, terrace, wall seepage, basement, and industrial waterproofing engineering. Inspection-led diagnostics, elastomeric PU membranes, and PU injection grouting across Delhi NCR.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  authors: [{ name: "RoofShield Waterproofing Solutions" }],
  creator: "RoofShield Waterproofing Solutions",
  publisher: "RoofShield Waterproofing Solutions",
  keywords: [
    "waterproofing services in Noida",
    "terrace waterproofing Delhi NCR",
    "roof leakage repair near me",
    "wall seepage treatment",
    "basement waterproofing",
    "PU injection grouting",
    "waterproofing contractors Greater Noida Gurugram Delhi Ghaziabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "RoofShield Waterproofing Solutions",
    images: [{ url: "/images/site/roof-terrace.jpg", width: 1200, height: 630, alt: "RoofShield Waterproofing Solutions" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida",
    "google-site-verification": "EFbcQ1WH-dXcOElcQMqUP2clNITphtQTFEhtQt3lSJI",
    "msvalidate.01": "313C188FCE828D79E594DF7F98547AA8",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#071a30",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink selection:bg-brand-orange/25">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <Suspense fallback={null}><AnalyticsConsent /></Suspense>
      </body>
    </html>
  );
}
