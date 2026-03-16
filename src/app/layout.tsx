import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { MainHeader } from "@/components/layout/main-header";
import { AuthProvider } from "@/contexts/auth-context";
import { FooterWrapper } from "@/components/layout/footer-wrapper";
import { FloatingWhatsApp } from "@/components/whatsapp-float";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { SiteSchema } from "@/components/seo/site-schema";
import { Providers } from "@/components/providers";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rentnowpk.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RentNowPK — Car Rental Pakistan",
    template: "%s | RentNowPK",
  },
  description:
    "Pakistan's most transparent car rental platform. Compare daily & monthly rates from verified agencies in Karachi, Lahore, Islamabad and 300+ cities.",
  keywords: [
    "rent a car pakistan",
    "car rental karachi",
    "car rental lahore",
    "self drive car rental",
    "with driver car rental",
    "monthly car rental pakistan",
  ],
  authors: [{ name: "RentNowPK" }],
  creator: "RentNowPK",
  publisher: "RentNowPK",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: "RentNowPK — Car Rental Pakistan",
    description:
      "Compare daily & monthly rates from verified agencies across Pakistan.",
    url: siteUrl,
    siteName: "RentNowPK",
    locale: "en_US",
    type: "website",
    images: ["/hero-desktop.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RentNowPK — Car Rental Pakistan",
    description: "Compare rates from verified agencies across Pakistan.",
    creator: "@rentnowpk",
    images: ["/hero-desktop.webp"],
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
  alternates: { canonical: "./" },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased font-sans`}
        suppressHydrationWarning
      >
        <Providers>
          <AuthProvider>
            <MainHeader />
            {children}
            <FooterWrapper />
            <FloatingWhatsApp />
            <Analytics />
            <SiteSchema />
          </AuthProvider>
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-S8T1R71NDE"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-S8T1R71NDE');
            `}
          </Script>
        </Providers>
      </body>
    </html>
  );
}
