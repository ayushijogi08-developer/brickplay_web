import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ImageManifestProvider } from "@/components/providers/ImageManifestProvider";
import { getResolvedManifestMap } from "@/lib/imageManifest.server";
import { Preloader } from "@/components/layout/Preloader";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { RealEstateAgentJsonLd } from "@/components/seo/JsonLd";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-opsz-normal.woff2", style: "normal" },
    { path: "./fonts/fraunces-latin-opsz-italic.woff2", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin-opsz-normal.woff2", style: "normal" },
    { path: "./fonts/dm-sans-latin-opsz-italic.woff2", style: "italic" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});

const dmMono = localFont({
  src: [
    { path: "./fonts/dm-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-dm-mono",
  display: "swap",
  preload: true,
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bricksplaydevelopers.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1F1C1B",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bricksplay Developers — Builders in Akola | We Value Your Dreams",
    template: "%s | Bricksplay Developers, Akola",
  },
  description:
    "Bricksplay Developers is a residential real-estate builder in Akola, Maharashtra. Explore Vastu-compliant 2BHK and 3BHK flats on Gorakshan Road, completed homes, and solar-ready apartments.",
  keywords: [
    "builders in Akola",
    "2BHK flats in Akola",
    "3BHK flats in Akola",
    "flats on Gorakshan Road Akola",
    "Bricksplay Developers",
    "Anandam-2 Akola",
    "Vastu compliant flats in Akola",
    "solar apartments Akola",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Bricksplay Developers",
    title: "Bricksplay Developers — Builders in Akola",
    description:
      "Thoughtful, Vastu-compliant residential buildings in Akola, Maharashtra.",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "Bricksplay Developers — We value your dreams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bricksplay Developers — Builders in Akola",
    description:
      "Thoughtful, Vastu-compliant residential buildings in Akola, Maharashtra.",
    images: ["/brand/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const manifestMap = getResolvedManifestMap();

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#1F1C1B] text-[#F6EFE6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-[#DFB791] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1F1C1B]"
        >
          Skip to main content
        </a>
        <RealEstateAgentJsonLd />
        <TrackingScripts />
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <LocaleProvider>
          <ImageManifestProvider initialSlots={manifestMap}>
            <SmoothScrollProvider>
              <SiteHeader />
              <PageTransitionProvider>
                <main id="main-content" className="flex-1">
                  {children}
                </main>
              </PageTransitionProvider>
              <SiteFooter />
              <MobileStickyBar />
            </SmoothScrollProvider>
          </ImageManifestProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
