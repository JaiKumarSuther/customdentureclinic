import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { JsonLd, localBusinessSchema } from "@/lib/schema";
import { site } from "@/lib/data";

const fraunces = localFont({
  src: [
    { path: "./fonts/Fraunces-normal.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/Fraunces-italic.woff2", style: "italic", weight: "100 900" },
  ],
  display: "swap",
  variable: "--font-fraunces",
});

const sourceSans = localFont({
  src: [
    { path: "./fonts/SourceSans3-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/SourceSans3-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/SourceSans3-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Dentures Sunshine Coast QLD — Custom Denture Clinic",
    template: "%s — Custom Denture Clinic",
  },
  description:
    "Natural-looking dentures on the Sunshine Coast. 25+ years' experience, SEMCD-certified prosthetists, in-house digital lab and same-day repairs. Book online today.",
  applicationName: site.name,
  keywords: [
    "dentures Sunshine Coast",
    "denture clinic Buderim",
    "dental prosthetist Caloundra",
    "SEMCD suction dentures",
    "digital dentures",
    "emergency denture repair",
  ],
  authors: [{ name: "Jai Kumar" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    title: "Dentures Sunshine Coast QLD — Custom Denture Clinic",
    description:
      "SEMCD-certified prosthetists with 25+ years' experience. In-house digital lab, same-day repairs and relines. Two clinics — Buderim & Caloundra.",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Denture Clinic — Sunshine Coast",
    description:
      "Quality custom dentures made on the Sunshine Coast since 2015. Free assessment, no referral needed.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0F4C5C",
  width: "device-width",
  initialScale: 1,
  // user-scalable intentionally NOT disabled — accessibility for older patients
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <body className="font-body antialiased">
        <JsonLd data={localBusinessSchema()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-teal-800 focus:px-5 focus:py-2 focus:text-sand-50"
        >
          Skip to content
        </a>
        <DisclaimerBanner />
        <SiteHeader />
        <main id="main" className="pb-20 lg:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
