import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ── SEO: Global metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://yourbaazar.com"),
  title: {
    default: "YourBaazar — India Ka #1 Seller-Friendly Marketplace | Sell Online Free",
    template: "%s | YourBaazar Seller Platform",
  },
  description:
    "YourBaazar pe free mein seller bano. Zero investment, pan-India delivery, 24-hr product approval, weekly bank settlement. India ke 28+ states mein apne products becho.",
  keywords: [
    "sell online india",
    "ecommerce seller platform india",
    "become seller india",
    "online marketplace india",
    "yourbaazar seller",
    "free online store india",
    "sell products online india",
    "small business online india",
    "pan india delivery seller",
    "weekly payment seller india",
    "zero investment selling india",
    "best marketplace for sellers india",
    "sell from home india",
    "online dukan india",
  ],
  authors: [{ name: "YourBaazar", url: "https://yourbaazar.com" }],
  creator: "YourBaazar",
  publisher: "YourBaazar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/",
    siteName: "YourBaazar",
    title: "YourBaazar — Sell Online India | Free Seller Registration",
    description:
      "India ka sabse seller-friendly marketplace. Zero fees, pan-India reach, 24-hr product approval, weekly direct bank payments.",
    images: [
      {
        url: "https://yourbaazar.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "YourBaazar — Sell Online India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@yourbaazar",
    title: "YourBaazar — Sell Online India | Free Seller Registration",
    description: "India ka sabse seller-friendly marketplace. Zero fees, pan-India reach, weekly payments.",
    images: ["https://yourbaazar.com/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

// ── JSON-LD: Organization + WebSite schema
function RootJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://yourbaazar.com/#organization",
        name: "YourBaazar",
        url: "https://yourbaazar.com",
        logo: {
          "@type": "ImageObject",
          url: "https://yourbaazar.com/logo.png",
        },
        description:
          "YourBaazar ek seller-first Indian ecommerce marketplace hai — free registration, pan-India delivery, weekly bank payments.",
        foundingDate: "2023",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Modinagar",
          addressRegion: "Uttar Pradesh",
          postalCode: "201204",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9758464721",
          contactType: "customer support",
          availableLanguage: ["Hindi", "English"],
          areaServed: "IN",
          hoursAvailable: "Mo-Sa 10:00-18:00",
        },
        email: "sellersupport@yourbaazarseller.com",
        sameAs: ["https://yourbaazar.com/seller/"],
      },
      {
        "@type": "WebSite",
        "@id": "https://yourbaazar.com/#website",
        url: "https://yourbaazar.com",
        name: "YourBaazar",
        description: "India ka seller-friendly online marketplace",
        publisher: { "@id": "https://yourbaazar.com/#organization" },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* JSON-LD goes inside body — Next.js App Router handles <head> automatically */}
        <RootJsonLd />
        <Navbar />
        {children}
      </body>
    </html>
  );
}