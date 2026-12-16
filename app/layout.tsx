import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display, IBM_Plex_Mono, Plus_Jakarta_Sans, JetBrains_Mono, Syne, Exo_2, Source_Serif_4, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipLink } from "@/components/SkipLink";
import "./globals.css";
import "./brief.css";
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA } from "@/lib/schema";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-serif",
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

/* Article fonts — Exo 2 (headings/UI) + Source Serif 4 (body) */
const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const sourceSerif4 = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
});

/* Brand logotype — Space Grotesk gives an engineered, premium identity */
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.evpulse.co.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "EVPulse — EV Battery Technology Newsroom & Engineering Calculators",
    template: "%s | EVPulse",
  },
  description: "Deep-dive analysis on EV batteries, BMS design, cell chemistry, and thermal management. Free calculators for pack design and SOC estimation.",
  keywords: ["EV battery", "electric vehicle", "BMS design", "battery management system", "LFP battery", "NMC battery", "sodium ion battery", "thermal management", "EV charging", "battery pack design", "SOC estimation", "EV benchmarks", "battery engineering", "cell chemistry", "immersion cooling", "CCS charging", "ISO 15118", "UN ECE R100"],
  authors: [{ name: "Sai Chaitanya Dasari", url: "https://www.linkedin.com/in/dasarisaisrinivasachaitanya" }],
  creator: "EVPulse",
  publisher: "EVPulse",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "EVPulse",
    title: "EVPulse — EV Battery Technology Newsroom & Engineering Calculators",
    description: "Deep-dive analysis on EV batteries, BMS design, cell chemistry, thermal management, and charging. Free calculators for pack design and SOC estimation.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "EVPulse — EV Battery Technology Newsroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EVPulse — EV Battery Technology Newsroom & Engineering Calculators",
    description: "Deep-dive EV battery technical analysis, BMS design, and cell chemistry. Free engineering calculators.",
    images: ["/og-image.svg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSerifDisplay.variable} ${dmSans.variable} ${ibmMono.variable} ${plusJakarta.variable} ${jetBrainsMono.variable} ${exo2.variable} ${sourceSerif4.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <link rel="alternate" type="application/rss+xml" title="EVPulse articles" href="/feed.xml" />
        <meta name="theme-color" content="#0099b8" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="EVPulse" />
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <SiteHeader />
        <main id="main-content" className="flex-1 main-content-with-header" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        {process.env.VERCEL_ENV === "production" && (
          <script defer src="/evpulse-measure.js" />
        )}
        <script src="/evpulse-polls.js" defer></script>
      </body>
    </html>
  );
}
