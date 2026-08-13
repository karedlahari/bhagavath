import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MandalaBackground } from "@/components/ui/MandalaBackground";
import { EVENT_CONFIG } from "@/content/config";

export const metadata: Metadata = {
  metadataBase: new URL(EVENT_CONFIG.siteUrl),
  title: {
    default:
      "Bhagavadgita Vishwa Mahotsav 2027 | One Journey — Recitation to Realization",
    template: "%s | Bhagavadgita Vishwa Mahotsav 2027",
  },
  description:
    "Bhagavadgita Vishwa Mahotsav 2027 — A landmark global spiritual and cultural initiative. 18 Countries • 18 Languages • 18 Chapters. Global Curtain Raiser: 20 December 2026. Main Event: 06 February 2027, Hyderabad, India.",
  keywords: [
    "Bhagavadgita Vishwa Mahotsav 2027",
    "Bhagavad Gita",
    "Global Spiritual Event",
    "Hyderabad 2027",
    "BGVM 2027",
    "18 Countries 18 Languages 18 Chapters",
    "Recitation to Realization",
  ],
  authors: [{ name: "Propel Forge" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: EVENT_CONFIG.siteUrl,
    siteName: "Bhagavadgita Vishwa Mahotsav 2027",
    title:
      "Bhagavadgita Vishwa Mahotsav 2027 | One Journey — Recitation to Realization",
    description:
      "A landmark global spiritual and cultural initiative — 18 Countries, 18 Languages, 18 Chapters. 06 February 2027, Hyderabad, India.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bhagavadgita Vishwa Mahotsav 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Bhagavadgita Vishwa Mahotsav 2027 | One Journey — Recitation to Realization",
    description:
      "A landmark global spiritual and cultural initiative — 18 Countries, 18 Languages, 18 Chapters. 06 February 2027, Hyderabad, India.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d1b4b",
};

/**
 * Root layout — only provides <html> + <head> shell and global CSS.
 * Header/Footer are injected by the (site) group layout, NOT here.
 * Admin routes use their own group layout with no Header/Footer.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Event",
              name: "Bhagavadgita Vishwa Mahotsav 2027",
              description:
                "A landmark global spiritual and cultural initiative celebrating the timeless wisdom of the Bhagavad Gita.",
              startDate: "2027-02-06",
              location: {
                "@type": "Place",
                name: "Hyderabad, Telangana, India",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Hyderabad",
                  addressRegion: "Telangana",
                  addressCountry: "IN",
                },
              },
              organizer: { "@type": "Organization", name: "Propel Forge" },
              url: EVENT_CONFIG.siteUrl,
            }),
          }}
        />
      </head>
      <body className="bg-navy-950 text-white antialiased font-sans">
        <div className="relative min-h-screen">
    <MandalaBackground />

    <div className="relative z-10">
      {children}
    </div>
  </div>
      </body>
    </html>
  );
}
