import { SiteBookings } from "@/app/grow/extras";
import { SiteChrome } from "@/components/site-chrome";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GeistSans, GeistMono } from "geist/font";
import "./globals.css";
import "./home.css";
import "./site-theme.css";
import "./marketing-guides.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { StickyMobileCTA } from "@/components/sticky-mobile-cta";
import { SITE_CONFIG } from "@/lib/constants";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "GetLeadLocal | Generate More Qualified Leads",
    template: "%s | GetLeadLocal",
  },
  description:
    "Google Ads, Facebook/Instagram Ads, and Local SEO for plumbers, HVAC companies, roofers, and local service businesses. Get more calls and booked jobs.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "GetLeadLocal | Google Ads, Facebook Ads & Local SEO",
    description:
      "Google Ads, Facebook/Instagram Ads, and Local SEO specialists for local service businesses. More calls, more leads, more jobs.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GetLeadLocal",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "C0_PtJ7to003_TlMIMJvfz8LQT5tN4Yrv_gnRPhcZXk",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  description: SITE_CONFIG.description,
  areaServed: "US",
  "@id": SITE_CONFIG.url + "/#agency",
  serviceType: [
    "Website Design",
    "Digital Marketing",
    "Lead Generation",
    "Google Ads",
    "Meta Ads",
    "Local SEO",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <SiteChrome>
          <Navbar />
        </SiteChrome>
        <main>{children}</main>
        <SiteBookings />
        <SiteChrome>
          <Footer />
          <StickyMobileCTA />
        </SiteChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script id="microsoft-clarity" strategy="beforeInteractive">
          {`(function(w,d){
            if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl || w.clarity) return;
            w.clarity = function(){ (w.clarity.q = w.clarity.q || []).push(arguments); };
            var tag = d.createElement("script");
            tag.async = true;
            tag.src = "https://www.clarity.ms/tag/y5u1ek5biw";
            d.head.appendChild(tag);
          })(window,document);`}
        </Script>
      </body>
    </html>
  );
}
