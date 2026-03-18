// ============================================================
//  YourBaazar — Complete SEO File
//  Paste relevant section into each page's metadata export
//  + JSON-LD <script> tag inside each page's JSX
// ============================================================

// ─────────────────────────────────────────────
//  1.  ROOT LAYOUT  (app/layout.tsx)
//      Replace existing metadata export with this
// ─────────────────────────────────────────────

import type { Metadata } from "next";

export const metadata: Metadata = {
  // ── Base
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
    "local seller marketplace india",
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
  category: "ecommerce",
  classification: "Business, Ecommerce, Marketplace",

  // ── Open Graph (Facebook / WhatsApp / LinkedIn previews)
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/",
    siteName: "YourBaazar",
    title: "YourBaazar — Sell Online India | Free Seller Registration",
    description:
      "India ka sabse seller-friendly marketplace. Zero fees, pan-India reach, 24-hr product approval, weekly direct bank payments. Aaj seller bano!",
    images: [
      {
        url: "https://yourbaazar.com/og-image.jpg", // replace with actual OG image URL
        width: 1200,
        height: 630,
        alt: "YourBaazar — Sell Online India",
      },
    ],
  },

  // ── Twitter / X Card
  twitter: {
    card: "summary_large_image",
    site: "@yourbaazar",
    creator: "@yourbaazar",
    title: "YourBaazar — Sell Online India | Free Seller Registration",
    description:
      "India ka sabse seller-friendly marketplace. Zero fees, pan-India reach, weekly payments.",
    images: ["https://yourbaazar.com/og-image.jpg"],
  },

  // ── Robots
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Verification (add your actual codes)
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
    // bing: "YOUR_BING_VERIFICATION_CODE",
  },

  // ── Alternate languages
  alternates: {
    canonical: "https://yourbaazar.com/seller/",
    languages: {
      "en-IN": "https://yourbaazar.com/seller/",
    },
  },

  // ── Icons
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },

  // ── App / PWA
  applicationName: "YourBaazar",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "YourBaazar",
  },
};


// ─────────────────────────────────────────────
//  JSON-LD FOR ROOT LAYOUT
//  Add inside <head> in layout.tsx
// ─────────────────────────────────────────────

export const RootJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      // Organization
      {
        "@type": "Organization",
        "@id": "https://yourbaazar.com/#organization",
        name: "YourBaazar",
        alternateName: "Yourbaazarseller",
        url: "https://yourbaazar.com",
        logo: {
          "@type": "ImageObject",
          url: "https://yourbaazar.com/logo.png",
          width: 200,
          height: 60,
        },
        description:
          "YourBaazar ek seller-first Indian ecommerce marketplace hai jahan sellers free mein register karke pan-India apne products sell kar sakte hain.",
        foundingDate: "2023",
        foundingLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Modinagar",
            addressRegion: "Uttar Pradesh",
            addressCountry: "IN",
          },
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-9758464721",
            contactType: "customer support",
            availableLanguage: ["Hindi", "English"],
            areaServed: "IN",
            hoursAvailable: "Mo-Sa 10:00-18:00",
          },
        ],
        sameAs: [
          "https://yourbaazar.com/seller/",
          "https://yourbaazar.com/about_us/",
        ],
        email: "sellersupport@yourbaazarseller.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Modinagar",
          addressRegion: "Uttar Pradesh",
          postalCode: "201204",
          addressCountry: "IN",
        },
      },
      // WebSite
      {
        "@type": "WebSite",
        "@id": "https://yourbaazar.com/#website",
        url: "https://yourbaazar.com",
        name: "YourBaazar",
        description: "India ka seller-friendly online marketplace",
        publisher: { "@id": "https://yourbaazar.com/#organization" },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://yourbaazar.com/search?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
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
};


// ══════════════════════════════════════════════════════════════
//
//  PAGE-WISE METADATA + JSON-LD
//  Copy each section to its respective page file
//
// ══════════════════════════════════════════════════════════════


// ─────────────────────────────────────────────
//  2.  HOME PAGE  (app/page.tsx)
// ─────────────────────────────────────────────

export const homeMetadata: Metadata = {
  title: "Online Sell Karo India Mein Free | YourBaazar Seller Platform",
  description:
    "YourBaazar pe free mein seller bano. Zero investment, pan-India delivery to 28+ states, 24-hour product approval, weekly direct bank settlement. India ka sabse seller-friendly marketplace.",
  keywords: [
    "sell online india free",
    "free seller registration india",
    "online marketplace india sellers",
    "zero investment online selling",
    "pan india delivery seller platform",
    "weekly payment ecommerce india",
    "best platform to sell online india 2024",
    "sell from home india no investment",
    "small business online marketplace india",
    "yourbaazar seller registration",
    "ecommerce seller platform modinagar",
    "how to sell online in india",
    "online dukaan india free",
    "ghar se online business india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/" },
  openGraph: {
    title: "Online Sell Karo India Mein Free | YourBaazar",
    description:
      "Zero investment, pan-India reach, 24-hr approval, weekly bank payment. Aaj free mein seller bano!",
    url: "https://yourbaazar.com/seller/",
    images: [{ url: "https://yourbaazar.com/og-home.jpg", width: 1200, height: 630, alt: "YourBaazar - Sell Online India Free" }],
  },
};

export const HomeJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/#webpage",
        url: "https://yourbaazar.com/seller/",
        name: "Online Sell Karo India Mein Free | YourBaazar Seller Platform",
        description:
          "YourBaazar pe free mein seller bano. Zero investment, pan-India delivery, weekly bank settlement.",
        isPartOf: { "@id": "https://yourbaazar.com/#website" },
        about: { "@id": "https://yourbaazar.com/#organization" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" }],
        },
        inLanguage: "en-IN",
        datePublished: "2023-01-01",
        dateModified: new Date().toISOString().split("T")[0],
      },
      {
        "@type": "Service",
        "@id": "https://yourbaazar.com/seller/#service",
        name: "YourBaazar Seller Platform",
        provider: { "@id": "https://yourbaazar.com/#organization" },
        serviceType: "Online Marketplace for Sellers",
        description:
          "India ke sellers ke liye free online selling platform — product listing, pan-India delivery, weekly payments.",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          description: "Free seller registration with zero joining fee",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Seller Services",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Free Store Setup" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pan India Shipping" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Weekly Payment Settlement" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sales Analytics Dashboard" } },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://yourbaazar.com/seller/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "YourBaazar pe seller banne ke liye koi fee lagti hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Bilkul nahi. YourBaazar pe seller registration 100% free hai. Koi joining fee, subscription ya hidden charges nahi hain.",
            },
          },
          {
            "@type": "Question",
            name: "Product approval mein kitna time lagta hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "YourBaazar 24 ghante mein product review karta hai. Approval ke baad 24 ghante mein product live ho jaata hai — yaani max 48 hours mein selling shuru.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar sellers ko payment kab milti hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Weekly settlement cycle hai. Friday tak delivered orders ka payment Saturday-Sunday process hota hai aur Monday ko seedha bank account mein NEFT/IMPS se transfer hota hai.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar kitne states mein deliver karta hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "YourBaazar India ke 28+ states aur 19,000+ pin codes mein delivery karta hai — pan India coverage with trusted courier partners.",
            },
          },
          {
            "@type": "Question",
            name: "Seller register karne ke liye kaun kaun se documents chahiye?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "GST number, bank account details, aur valid identity/address proof (Aadhar, PAN) ki zaroorat hogi. Sab kuch 100% digital process hai.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


// ─────────────────────────────────────────────
//  3.  ABOUT PAGE  (app/about/page.tsx)
// ─────────────────────────────────────────────

export const aboutMetadata: Metadata = {
  title: "About YourBaazar | India Ka Seller-First Online Marketplace",
  description:
    "YourBaazar ki kahani — Modinagar UP se shuru hua ek sapna jo aaj India ke 5,000+ sellers ki zindagi badal raha hai. Jaano humara mission, vision, aur platform.",
  keywords: [
    "about yourbaazar",
    "yourbaazar company",
    "yourbaazar story",
    "indian ecommerce startup",
    "seller marketplace india",
    "modinagar ecommerce company",
    "small seller platform india",
    "yourbaazar mission vision",
    "best ecommerce platform small sellers india",
    "local seller online india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/about/" },
  openGraph: {
    title: "About YourBaazar | India Ka Seller-First Marketplace",
    description: "5,000+ sellers, 28+ states, ₹0 fees. YourBaazar ki poori kahani yahan hai.",
    url: "https://yourbaazar.com/seller/about/",
    images: [{ url: "https://yourbaazar.com/og-about.jpg", width: 1200, height: 630, alt: "About YourBaazar" }],
  },
};

export const AboutJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://yourbaazar.com/seller/about/#webpage",
        url: "https://yourbaazar.com/seller/about/",
        name: "About YourBaazar | India Ka Seller-First Marketplace",
        description:
          "YourBaazar ki kahani, mission, vision aur 5000+ sellers ke saath journey.",
        isPartOf: { "@id": "https://yourbaazar.com/#website" },
        about: { "@id": "https://yourbaazar.com/#organization" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "About", item: "https://yourbaazar.com/seller/about/" },
          ],
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://yourbaazar.com/#localbusiness",
        name: "YourBaazar",
        description:
          "India ke local sellers ke liye free ecommerce marketplace — zero investment, pan-India reach, weekly payments.",
        url: "https://yourbaazar.com",
        telephone: "+91-9758464721",
        email: "sellersupport@yourbaazarseller.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Modinagar",
          addressLocality: "Modinagar",
          addressRegion: "Uttar Pradesh",
          postalCode: "201204",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "28.8318",
          longitude: "77.5811",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "10:00",
            closes: "18:00",
          },
        ],
        currenciesAccepted: "INR",
        priceRange: "Free",
        areaServed: { "@type": "Country", name: "India" },
        knowsAbout: ["Ecommerce", "Online Marketplace", "Seller Platform", "Pan India Delivery"],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


// ─────────────────────────────────────────────
//  4.  PAYMENTS PAGE  (app/payments/page.tsx)
// ─────────────────────────────────────────────

export const paymentsMetadata: Metadata = {
  title: "Seller Payment & Weekly Settlement | YourBaazar",
  description:
    "YourBaazar ka transparent payment system — Friday cutoff, Monday bank transfer. Weekly settlements, secure wallet, zero hidden fees. Seller ki kamai time pe.",
  keywords: [
    "yourbaazar seller payment",
    "ecommerce seller weekly settlement india",
    "seller payment system india",
    "online marketplace payment policy india",
    "weekly seller payout india",
    "seller bank transfer india",
    "ecommerce payment settlement india",
    "yourbaazar wallet",
    "seller payment monday india",
    "transparent payment system ecommerce",
    "no hidden fees seller platform india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/payments/" },
  openGraph: {
    title: "Seller Payments & Weekly Settlement | YourBaazar",
    description: "Friday cutoff → Monday bank transfer. Zero hidden fees, full transparency. Apni kamai time pe pao!",
    url: "https://yourbaazar.com/seller/payments/",
    images: [{ url: "https://yourbaazar.com/og-payments.jpg", width: 1200, height: 630, alt: "YourBaazar Seller Payment System" }],
  },
};

export const PaymentsJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/payments/#webpage",
        url: "https://yourbaazar.com/seller/payments/",
        name: "Seller Payment & Weekly Settlement | YourBaazar",
        description: "YourBaazar ka weekly payment settlement system — Friday cutoff, Monday bank transfer, zero hidden fees.",
        isPartOf: { "@id": "https://yourbaazar.com/#website" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Payments", item: "https://yourbaazar.com/seller/payments/" },
          ],
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "YourBaazar sellers ko payment kab milti hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Weekly settlement hai. Friday raat tak ke delivered orders Saturday-Sunday process hote hain aur Monday ko seedha seller ke bank account mein NEFT/IMPS se transfer hota hai.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar pe koi hidden payment charges hain kya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Koi hidden charges nahi hain. Registration free hai. Sirf standard payment gateway charges (approx 2%) aur applicable shipping difference deduct hoti hai — sab kuch wallet history mein clearly dikhta hai.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar pe payment methods kaunse accept hote hain?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "YourBaazar UPI (GPay, PhonePe, Paytm), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking aur Cash on Delivery — sabhi popular payment methods support karta hai.",
            },
          },
          {
            "@type": "Question",
            name: "Agar bank details galat ho toh kya hoga?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Galat bank details ki wajah se payment fail hoti hai aur reprocessing charges lag sakte hain. Seller apna bank account dashboard mein anytime update kar sakta hai.",
            },
          },
        ],
      },
      {
        "@type": "HowTo",
        name: "YourBaazar pe Seller Payment Kaise Milti Hai",
        description: "YourBaazar ka weekly payment settlement process step-by-step.",
        step: [
          { "@type": "HowToStep", position: 1, name: "Orders Deliver Karo", text: "Monday se Friday tak orders receive karo aur deliver karo." },
          { "@type": "HowToStep", position: 2, name: "Friday Cutoff", text: "Friday raat tak successfully delivered aur accepted orders settlement mein count hote hain." },
          { "@type": "HowToStep", position: 3, name: "Settlement Processing", text: "Saturday aur Sunday ko YourBaazar finance team saare eligible orders calculate karti hai." },
          { "@type": "HowToStep", position: 4, name: "Monday Bank Transfer", text: "Monday ko seedha aapke registered bank account mein NEFT/IMPS se payment aati hai." },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


// ─────────────────────────────────────────────
//  5.  DELIVERY PAGE  (app/delivery/page.tsx)
// ─────────────────────────────────────────────

export const deliveryMetadata: Metadata = {
  title: "Pan India Delivery & Shipping Policy | YourBaazar Seller",
  description:
    "YourBaazar ka hybrid shipping model — 28+ states, 19,000+ pin codes, 2-5 day delivery. Seller ke liye transparent shipping rates, packaging guidelines aur tracking system.",
  keywords: [
    "yourbaazar delivery policy",
    "pan india shipping seller",
    "ecommerce delivery india 28 states",
    "yourbaazar shipping charges",
    "seller shipping policy india",
    "hybrid shipping model india",
    "online seller delivery india",
    "courier partner seller india",
    "seller shipping rate india",
    "yourbaazar tracking",
    "free shipping threshold ecommerce india",
    "seller packaging guidelines india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/delivery/" },
  openGraph: {
    title: "Pan India Delivery & Shipping | YourBaazar Seller",
    description: "28+ states, 19,000+ pincodes. Hybrid model, transparent rates, real-time tracking.",
    url: "https://yourbaazar.com/seller/delivery/",
    images: [{ url: "https://yourbaazar.com/og-delivery.jpg", width: 1200, height: 630, alt: "YourBaazar Pan India Delivery" }],
  },
};

export const DeliveryJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/delivery/#webpage",
        url: "https://yourbaazar.com/seller/delivery/",
        name: "Pan India Delivery & Shipping Policy | YourBaazar Seller",
        description:
          "Hybrid shipping model, 28+ states, 19000+ pincodes, real-time tracking, transparent rates.",
        isPartOf: { "@id": "https://yourbaazar.com/#website" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Delivery", item: "https://yourbaazar.com/seller/delivery/" },
          ],
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "YourBaazar shipping model kaise kaam karta hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "YourBaazar hybrid shipping model follow karta hai. Seller ek base shipping price set karta hai jo customer pay karta hai. Agar actual shipping zyada hai toh difference seller pay karta hai. ₹1,500+ ke orders pe customer ke liye shipping free hoti hai.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar kitne states mein deliver karta hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "YourBaazar India ke 28+ states aur 19,000+ pin codes mein deliver karta hai — local same-day delivery se lekar extended zones (NE states, J&K) tak 3-5 din mein.",
            },
          },
          {
            "@type": "Question",
            name: "Seller ko order dispatch karne mein kitna time hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Order aane ke 24-48 ghante mein dispatch karna best practice hai. Late dispatch se seller rating pe impact padta hai.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar branded packaging compulsory hai kya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Haan, har parcel pe YourBaazar branded tape ya packaging compulsory hai. Isse brand trust badhta hai aur returns kam hote hain.",
            },
          },
        ],
      },
      {
        "@type": "ShippingDeliveryTime",
        businessDays: { "@type": "QuantitativeValue", minValue: 2, maxValue: 5 },
        cutoffTime: "18:00:00",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 2,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 5,
          unitCode: "DAY",
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


// ─────────────────────────────────────────────
//  6.  RETURNS PAGE  (app/returns/page.tsx)
// ─────────────────────────────────────────────

export const returnsMetadata: Metadata = {
  title: "Orders & Returns Policy for Sellers | YourBaazar",
  description:
    "YourBaazar ka seller returns policy — valid return reasons, return process, reverse logistics, refund adjustment. Orders manage karo aur returns handle karo stress-free.",
  keywords: [
    "yourbaazar returns policy",
    "seller return policy india",
    "ecommerce return process seller india",
    "reverse logistics seller india",
    "order management seller platform india",
    "yourbaazar order returns",
    "valid returns ecommerce india",
    "seller refund policy india",
    "online marketplace return rules india",
    "yourbaazar dispute resolution",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/returns/" },
  openGraph: {
    title: "Orders & Returns Policy | YourBaazar Seller",
    description: "Valid returns, auto reverse logistics, fair dispute resolution. Seller ke liye transparent aur simple returns.",
    url: "https://yourbaazar.com/seller/returns/",
    images: [{ url: "https://yourbaazar.com/og-returns.jpg", width: 1200, height: 630, alt: "YourBaazar Returns Policy" }],
  },
};

export const ReturnsJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/returns/#webpage",
        url: "https://yourbaazar.com/seller/returns/",
        name: "Orders & Returns Policy | YourBaazar Seller",
        description:
          "Valid return reasons, step-by-step return process, reverse logistics, refund adjustment — sab kuch clear hai.",
        isPartOf: { "@id": "https://yourbaazar.com/#website" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Orders & Returns", item: "https://yourbaazar.com/seller/returns/" },
          ],
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "YourBaazar pe kaun si returns valid hain?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Damaged product, wrong product, defective item, ya description se mismatch — yeh sab valid return reasons hain. Buyer's remorse ya used product returns accepted nahi hote.",
            },
          },
          {
            "@type": "Question",
            name: "Return process mein kitna time lagta hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Return approve hone ke baad reverse pickup 2-4 business days mein hoti hai. Product seller ke paas 3-7 din mein wapas pahunchta hai. Refund adjustment next settlement mein reflect hoti hai.",
            },
          },
          {
            "@type": "Question",
            name: "Seller return refuse kar sakta hai kya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Valid returns refuse karna allowed nahi hai. Aise karne par penalty aur seller rating impact hoti hai. YourBaazar reverse logistics automatically handle karta hai — seller ko sirf product receive karna hota hai.",
            },
          },
          {
            "@type": "Question",
            name: "Return returns ka refund kaise milta hai customer ko?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Customer ka refund YourBaazar directly process karta hai. Return amount seller ke wallet se automatically adjust hoti hai aur next settlement mein clearly dikhti hai.",
            },
          },
        ],
      },
      {
        "@type": "MerchantReturnPolicy",
        "@id": "https://yourbaazar.com/seller/returns/#policy",
        applicableCountry: "IN",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
        refundType: "https://schema.org/FullRefund",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


// ─────────────────────────────────────────────
//  7.  CONTACT PAGE  (app/contact/page.tsx)
// ─────────────────────────────────────────────

export const contactMetadata: Metadata = {
  title: "Seller Bano Free Mein | Contact YourBaazar | +91-9758464721",
  description:
    "YourBaazar pe seller register karo — bilkul free. Ya hamare saath contact karo: +91-9758464721 | sellersupport@yourbaazarseller.com | Modinagar, Uttar Pradesh.",
  keywords: [
    "yourbaazar seller registration",
    "yourbaazar contact",
    "seller register yourbaazar",
    "yourbaazar phone number",
    "yourbaazar support",
    "online seller registration india free",
    "yourbaazar modinagar",
    "sell online register india",
    "ecommerce seller signup india",
    "yourbaazar helpline",
    "start selling online india contact",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/contact/" },
  openGraph: {
    title: "Seller Bano Free | Contact YourBaazar",
    description: "Register karo free mein ya call karo: +91-9758464721. 10 minute mein seller bano!",
    url: "https://yourbaazar.com/seller/contact/",
    images: [{ url: "https://yourbaazar.com/og-contact.jpg", width: 1200, height: 630, alt: "Contact YourBaazar" }],
  },
};

export const ContactJsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://yourbaazar.com/seller/contact/#webpage",
        url: "https://yourbaazar.com/seller/contact/",
        name: "Contact YourBaazar | Seller Bano Free Mein",
        description: "YourBaazar se contact karo ya free mein seller register karo.",
        isPartOf: { "@id": "https://yourbaazar.com/#website" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Contact", item: "https://yourbaazar.com/seller/contact/" },
          ],
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "LocalBusiness",
        name: "YourBaazar Seller Support",
        image: "https://yourbaazar.com/logo.png",
        url: "https://yourbaazar.com",
        telephone: "+91-9758464721",
        email: "sellersupport@yourbaazarseller.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Modinagar",
          addressLocality: "Modinagar",
          addressRegion: "Uttar Pradesh",
          postalCode: "201204",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "28.8318",
          longitude: "77.5811",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "10:00",
            closes: "18:00",
          },
        ],
        priceRange: "Free",
        description:
          "YourBaazar seller support team — free seller registration, product approval, payment queries ke liye call ya email karo.",
        areaServed: { "@type": "Country", name: "India" },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "YourBaazar pe seller kaise bante hain?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "yourbaazar.com/seller pe jaao, free register karo, GST aur bank details submit karo. 24 ghante mein product approve hota hai aur selling shuru ho jaati hai.",
            },
          },
          {
            "@type": "Question",
            name: "YourBaazar ka contact number kya hai?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "YourBaazar ka seller support number hai +91-9758464721. Monday to Saturday, 10 AM se 6 PM tak available hai.",
            },
          },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};


// ══════════════════════════════════════════════════════════════
//
//  HOW TO USE — QUICK GUIDE
//
//  Step 1: app/layout.tsx
//  ──────────────────────
//  import { RootJsonLd } from "@/seo/seo-all-pages"
//  Inside <head>: <RootJsonLd />
//  Replace metadata export with rootMetadata from above.
//
//  Step 2: Each page file
//  ──────────────────────
//  // app/page.tsx (Home)
//  export { homeMetadata as metadata } from "@/seo/seo-all-pages"
//  import { HomeJsonLd } from "@/seo/seo-all-pages"
//  Inside JSX return: <HomeJsonLd />    ← add at top of <main>
//
//  // app/about/page.tsx
//  export { aboutMetadata as metadata } from "@/seo/seo-all-pages"
//  import { AboutJsonLd } from "@/seo/seo-all-pages"
//
//  // app/payments/page.tsx
//  export { paymentsMetadata as metadata } from "@/seo/seo-all-pages"
//  import { PaymentsJsonLd } from "@/seo/seo-all-pages"
//
//  // app/delivery/page.tsx
//  export { deliveryMetadata as metadata } from "@/seo/seo-all-pages"
//  import { DeliveryJsonLd } from "@/seo/seo-all-pages"
//
//  // app/returns/page.tsx
//  export { returnsMetadata as metadata } from "@/seo/seo-all-pages"
//  import { ReturnsJsonLd } from "@/seo/seo-all-pages"
//
//  // app/contact/page.tsx
//  export { contactMetadata as metadata } from "@/seo/seo-all-pages"
//  import { ContactJsonLd } from "@/seo/seo-all-pages"
//
//  Step 3: Create /public/sitemap.xml  (see below)
//  Step 4: Create /public/robots.txt   (see below)
//
// ══════════════════════════════════════════════════════════════