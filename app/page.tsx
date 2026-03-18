import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Online Sell Karo India Mein Free | YourBaazar Seller Platform",
  description:
    "YourBaazar pe free mein seller bano. Zero investment, pan-India delivery to 28+ states, 24-hour product approval, weekly direct bank settlement. India ka sabse seller-friendly marketplace.",
  keywords: [
    "sell online india free", "free seller registration india",
    "online marketplace india sellers", "zero investment online selling",
    "pan india delivery seller platform", "weekly payment ecommerce india",
    "best platform to sell online india 2025", "sell from home india no investment",
    "small business online marketplace india", "yourbaazar seller registration",
    "how to sell online in india", "online dukaan india free",
    "ghar se online business india", "ecommerce seller platform up india",
    "apna business online le jao india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/",
    siteName: "YourBaazar",
    title: "Online Sell Karo India Mein Free | YourBaazar",
    description: "Zero investment, pan-India reach, 24-hr approval, weekly bank payment. Aaj free mein seller bano!",
    images: [{ url: "https://yourbaazar.com/og-home.jpg", width: 1200, height: 630, alt: "YourBaazar - Sell Online India Free" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Sell Karo India Mein Free | YourBaazar",
    description: "Zero investment, pan-India reach, weekly bank payment. Free mein seller bano!",
    images: ["https://yourbaazar.com/og-home.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

function HomeJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/#webpage",
        url: "https://yourbaazar.com/seller/",
        name: "Online Sell Karo India Mein Free | YourBaazar Seller Platform",
        description: "YourBaazar pe free mein seller bano. Zero investment, pan-India delivery, weekly bank settlement.",
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" }],
        },
      },
      {
        "@type": "Service",
        name: "YourBaazar Seller Platform",
        provider: { "@type": "Organization", name: "YourBaazar", url: "https://yourbaazar.com" },
        serviceType: "Online Marketplace for Sellers",
        description: "India ke sellers ke liye free online selling platform — product listing, pan-India delivery, weekly payments.",
        areaServed: { "@type": "Country", name: "India" },
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: "Free seller registration" },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "YourBaazar pe seller banne ke liye koi fee lagti hai?", acceptedAnswer: { "@type": "Answer", text: "Bilkul nahi. YourBaazar pe seller registration 100% free hai. Koi joining fee, subscription ya hidden charges nahi hain." } },
          { "@type": "Question", name: "Product approval mein kitna time lagta hai?", acceptedAnswer: { "@type": "Answer", text: "YourBaazar 24 ghante mein product review karta hai. Max 48 hours mein product live aur selling shuru." } },
          { "@type": "Question", name: "YourBaazar sellers ko payment kab milti hai?", acceptedAnswer: { "@type": "Answer", text: "Weekly settlement — Friday cutoff, Monday ko seedha bank account mein NEFT/IMPS transfer." } },
          { "@type": "Question", name: "YourBaazar kitne states mein deliver karta hai?", acceptedAnswer: { "@type": "Answer", text: "28+ states aur 19,000+ pin codes mein pan-India delivery available hai." } },
          { "@type": "Question", name: "Register ke liye kaun se documents chahiye?", acceptedAnswer: { "@type": "Answer", text: "GST number, bank account details, Aadhar/PAN — 100% digital process." } },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Home() {
  return (
    <main style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0D0D0D", overflowX: "hidden" }}>
      <HomeJsonLd />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        :root {
          --orange: #FF6B00;
          --orange-light: #FF8C00;
          --orange-glow: rgba(255,107,0,0.18);
          --dark: #0D0D0D;
          --warm-white: #FFFBF7;
          --gray: #6B7280;
        }

        /* ─── HERO ─── */
        .hero {
          min-height: 100vh;
          background: linear-gradient(165deg, #0D0D0D 0%, #1a0a00 50%, #0D0D0D 100%);
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-bg-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255,107,0,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,0,0.07) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
        }
        .hero-glow-1 {
          position: absolute;
          top: -200px;
          right: -100px;
          width: 700px;
          height: 700px;
          background: radial-gradient(ellipse, rgba(255,107,0,0.22) 0%, transparent 70%);
          animation: glow-pulse 5s ease-in-out infinite;
        }
        .hero-glow-2 {
          position: absolute;
          bottom: -150px;
          left: -100px;
          width: 500px;
          height: 500px;
          background: radial-gradient(ellipse, rgba(255,140,0,0.15) 0%, transparent 70%);
          animation: glow-pulse 7s ease-in-out infinite reverse;
        }
        @keyframes glow-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.12); opacity: 0.7; }
        }

        .hero-inner {
          position: relative;
          z-index: 10;
          max-width: 1280px;
          margin: 0 auto;
          padding: 80px 24px 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          width: 100%;
        }
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 48px;
            padding: 60px 20px 60px;
            text-align: center;
          }
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,107,0,0.15);
          border: 1px solid rgba(255,107,0,0.3);
          padding: 8px 16px;
          border-radius: 99px;
          color: #FF8C00;
          font-size: 13.5px;
          font-weight: 600;
          margin-bottom: 24px;
          animation: fadeInUp 0.6s ease both;
        }
        .hero-badge-dot {
          width: 7px; height: 7px;
          background: #FF6B00;
          border-radius: 99px;
          animation: blink 1.5s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .hero-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(38px, 5.5vw, 68px);
          font-weight: 900;
          line-height: 1.05;
          color: white;
          margin-bottom: 20px;
          animation: fadeInUp 0.7s ease 0.1s both;
          letter-spacing: -1.5px;
        }
        .hero-h1 .highlight {
          background: linear-gradient(90deg, #FF6B00, #FFB347);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-desc {
          color: rgba(255,255,255,0.72);
          font-size: clamp(16px, 2vw, 18.5px);
          line-height: 1.7;
          margin-bottom: 36px;
          max-width: 520px;
          animation: fadeInUp 0.7s ease 0.2s both;
        }
        @media (max-width: 900px) {
          .hero-desc { margin: 0 auto 36px; }
        }

        .hero-btns {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          animation: fadeInUp 0.7s ease 0.3s both;
        }
        @media (max-width: 900px) {
          .hero-btns { justify-content: center; }
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 16px 32px;
          border-radius: 14px;
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          color: white;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          box-shadow: 0 8px 32px rgba(255,107,0,0.4), 0 2px 8px rgba(255,107,0,0.3);
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 40px rgba(255,107,0,0.5);
        }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 15px 28px;
          border-radius: 14px;
          border: 1.5px solid rgba(255,255,255,0.2);
          color: rgba(255,255,255,0.88);
          font-weight: 600;
          font-size: 16px;
          text-decoration: none;
          transition: all 0.3s ease;
          backdrop-filter: blur(8px);
        }
        .btn-secondary:hover {
          border-color: rgba(255,107,0,0.5);
          color: #FF8C00;
          background: rgba(255,107,0,0.08);
        }

        .hero-stats {
          display: flex;
          gap: 28px;
          margin-top: 44px;
          flex-wrap: wrap;
          animation: fadeInUp 0.7s ease 0.4s both;
        }
        @media (max-width: 900px) {
          .hero-stats { justify-content: center; }
        }
        .hero-stat-item {
          display: flex;
          flex-direction: column;
        }
        .hero-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: white;
          line-height: 1;
        }
        .hero-stat-label {
          font-size: 12.5px;
          color: rgba(255,255,255,0.5);
          font-weight: 500;
          margin-top: 3px;
        }
        .hero-stat-div {
          width: 1.5px;
          background: rgba(255,255,255,0.12);
          align-self: stretch;
        }

        /* Hero Visual Card */
        .hero-visual {
          animation: fadeInRight 0.8s ease 0.3s both;
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .hero-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          overflow: hidden;
          backdrop-filter: blur(20px);
          box-shadow: 0 40px 80px rgba(0,0,0,0.4);
        }
        .hero-card-header {
          background: rgba(255,107,0,0.1);
          border-bottom: 1px solid rgba(255,107,0,0.15);
          padding: 14px 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .hero-card-dot {
          width: 10px; height: 10px;
          border-radius: 50%;
        }
        .hero-card-title {
          color: rgba(255,255,255,0.7);
          font-size: 13px;
          font-weight: 600;
          margin-left: 4px;
        }
        .hero-card-body {
          padding: 24px;
        }
        .dashboard-stat {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 18px;
          margin-bottom: 12px;
        }
        .dashboard-stat-label {
          color: rgba(255,255,255,0.45);
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 6px;
        }
        .dashboard-stat-val {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: white;
        }
        .dashboard-stat-change {
          display: inline-block;
          background: rgba(34,197,94,0.15);
          color: #4ade80;
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 99px;
          margin-top: 4px;
        }
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 14px;
        }
        .dashboard-mini {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 14px;
        }
        .dashboard-mini-label {
          color: rgba(255,255,255,0.4);
          font-size: 11.5px;
          font-weight: 500;
          margin-bottom: 4px;
        }
        .dashboard-mini-val {
          color: white;
          font-weight: 700;
          font-size: 18px;
        }
        .dashboard-mini-val.orange { color: #FF8C00; }
        .dashboard-bar {
          background: rgba(255,255,255,0.06);
          border-radius: 99px;
          height: 6px;
          overflow: hidden;
          margin-top: 6px;
        }
        .dashboard-bar-fill {
          height: 100%;
          border-radius: 99px;
          background: linear-gradient(90deg, #FF6B00, #FFB347);
          animation: bar-grow 2s ease 1s both;
        }
        @keyframes bar-grow {
          from { width: 0 !important; }
        }
        .notification-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          background: rgba(255,255,255,0.03);
          border-radius: 10px;
          margin-bottom: 8px;
        }
        .notif-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: rgba(255,107,0,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
        }
        .notif-text {
          color: rgba(255,255,255,0.75);
          font-size: 13px;
          line-height: 1.4;
        }
        .notif-time {
          color: rgba(255,255,255,0.3);
          font-size: 11px;
          margin-top: 2px;
        }

        /* ─── TICKER ─── */
        .ticker {
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          padding: 14px 0;
          overflow: hidden;
          white-space: nowrap;
        }
        .ticker-inner {
          display: inline-flex;
          animation: ticker-scroll 20s linear infinite;
          gap: 0;
        }
        .ticker-item {
          display: inline-flex;
          align-items: center;
          gap: 32px;
          padding: 0 32px;
          color: white;
          font-weight: 700;
          font-size: 14px;
        }
        .ticker-dot {
          width: 5px; height: 5px;
          background: rgba(255,255,255,0.5);
          border-radius: 50%;
          flex-shrink: 0;
        }
        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* ─── STATS STRIP ─── */
        .stats-strip {
          background: var(--warm-white);
          padding: 64px 24px;
          border-bottom: 1px solid #F0EDE8;
        }
        .stats-strip-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          text-align: center;
        }
        @media (max-width: 768px) {
          .stats-strip-inner { grid-template-columns: repeat(2, 1fr); }
        }
        .stat-card {
          padding: 28px 20px;
          border-radius: 20px;
          background: white;
          box-shadow: 0 4px 24px rgba(0,0,0,0.05);
          border: 1px solid #F0EDE8;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(255,107,0,0.12);
          border-color: rgba(255,107,0,0.2);
        }
        .stat-icon {
          font-size: 36px;
          margin-bottom: 12px;
          display: block;
        }
        .stat-number {
          font-family: 'Syne', sans-serif;
          font-size: 40px;
          font-weight: 800;
          color: var(--orange);
          line-height: 1;
          margin-bottom: 6px;
        }
        .stat-label {
          color: #6B7280;
          font-size: 14px;
          font-weight: 500;
        }

        /* ─── PROBLEM ─── */
        .problem-section {
          padding: 96px 24px;
          background: #0D0D0D;
          position: relative;
          overflow: hidden;
        }
        .section-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .section-label {
          display: inline-block;
          background: rgba(255,107,0,0.12);
          color: #FF8C00;
          font-size: 12.5px;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: 99px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 18px;
          border: 1px solid rgba(255,107,0,0.2);
        }
        .section-h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 4vw, 50px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 16px;
        }
        .section-h2.white { color: white; }
        .section-h2.dark { color: #0D0D0D; }
        .section-sub {
          font-size: 17px;
          line-height: 1.7;
          margin-bottom: 52px;
        }
        .section-sub.light { color: rgba(255,255,255,0.6); }
        .section-sub.gray { color: #6B7280; }

        .problem-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 768px) {
          .problem-grid { grid-template-columns: 1fr; }
        }
        .problem-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 32px 28px;
          transition: all 0.3s;
        }
        .problem-card:hover {
          background: rgba(255,107,0,0.05);
          border-color: rgba(255,107,0,0.2);
          transform: translateY(-4px);
        }
        .problem-emoji {
          font-size: 40px;
          margin-bottom: 16px;
          display: block;
        }
        .problem-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: white;
          margin-bottom: 10px;
        }
        .problem-desc {
          color: rgba(255,255,255,0.55);
          font-size: 15px;
          line-height: 1.65;
        }

        /* ─── SOLUTION / FEATURES ─── */
        .features-section {
          padding: 96px 24px;
          background: var(--warm-white);
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 900px) {
          .features-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .features-grid { grid-template-columns: 1fr; }
        }
        .feature-card {
          background: white;
          border: 1.5px solid #F0EDE8;
          border-radius: 22px;
          padding: 32px 28px;
          transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
          cursor: default;
        }
        .feature-card:hover {
          border-color: var(--orange);
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(255,107,0,0.14);
        }
        .feature-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #FFF2E8, #FFE0CC);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          margin-bottom: 20px;
          transition: transform 0.3s;
        }
        .feature-card:hover .feature-icon-wrap {
          transform: scale(1.1) rotate(-5deg);
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
        }
        .feature-title {
          font-family: 'Syne', sans-serif;
          font-size: 19px;
          font-weight: 700;
          color: #0D0D0D;
          margin-bottom: 10px;
        }
        .feature-desc {
          color: #6B7280;
          font-size: 14.5px;
          line-height: 1.65;
        }
        .feature-tag {
          display: inline-block;
          margin-top: 14px;
          font-size: 12px;
          font-weight: 600;
          color: var(--orange);
          background: rgba(255,107,0,0.1);
          padding: 4px 12px;
          border-radius: 99px;
        }

        /* ─── HOW IT WORKS ─── */
        .how-section {
          padding: 96px 24px;
          background: #0D0D0D;
        }
        .steps-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          position: relative;
        }
        @media (max-width: 768px) {
          .steps-container { grid-template-columns: 1fr; }
        }
        .steps-connector {
          position: absolute;
          top: 42px;
          left: calc(33.33% - 8px);
          right: calc(33.33% - 8px);
          height: 2px;
          background: linear-gradient(90deg, #FF6B00, #FF8C00, #FF6B00);
          z-index: 0;
        }
        @media (max-width: 768px) {
          .steps-connector { display: none; }
        }
        .step-card {
          position: relative;
          z-index: 1;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 22px;
          padding: 36px 28px;
          text-align: center;
          transition: all 0.3s;
        }
        .step-card:hover {
          background: rgba(255,107,0,0.06);
          border-color: rgba(255,107,0,0.25);
          transform: translateY(-6px);
        }
        .step-num {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: white;
          margin: 0 auto 20px;
          box-shadow: 0 8px 24px rgba(255,107,0,0.4);
        }
        .step-icon { font-size: 28px; margin-bottom: 12px; display: block; }
        .step-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: white;
          margin-bottom: 10px;
        }
        .step-desc {
          color: rgba(255,255,255,0.55);
          font-size: 14.5px;
          line-height: 1.65;
        }
        .step-time {
          display: inline-block;
          margin-top: 14px;
          font-size: 12px;
          font-weight: 600;
          color: #FF8C00;
          background: rgba(255,107,0,0.12);
          padding: 4px 12px;
          border-radius: 99px;
          border: 1px solid rgba(255,107,0,0.2);
        }

        /* ─── WHO CAN SELL ─── */
        .who-section {
          padding: 96px 24px;
          background: white;
        }
        .category-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        @media (max-width: 900px) {
          .category-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 600px) {
          .category-grid { grid-template-columns: repeat(2, 1fr); }
        }
        .cat-card {
          background: var(--warm-white);
          border: 1.5px solid #F0EDE8;
          border-radius: 18px;
          padding: 24px 16px;
          text-align: center;
          transition: all 0.3s;
          cursor: default;
        }
        .cat-card:hover {
          border-color: var(--orange);
          background: #FFF8F3;
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(255,107,0,0.1);
        }
        .cat-emoji { font-size: 36px; display: block; margin-bottom: 10px; }
        .cat-name {
          font-weight: 700;
          font-size: 14px;
          color: #0D0D0D;
        }
        .cat-count {
          font-size: 12px;
          color: #9CA3AF;
          margin-top: 3px;
          font-weight: 500;
        }

        /* ─── POLICIES ─── */
        .policies-section {
          padding: 96px 24px;
          background: linear-gradient(165deg, #1a0800 0%, #0D0D0D 100%);
        }
        .policies-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 768px) {
          .policies-grid { grid-template-columns: 1fr; }
        }
        .policy-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 22px;
          padding: 36px 28px;
          transition: all 0.3s;
        }
        .policy-card:hover {
          background: rgba(255,107,0,0.06);
          border-color: rgba(255,107,0,0.2);
        }
        .policy-icon {
          font-size: 42px;
          margin-bottom: 18px;
          display: block;
        }
        .policy-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: white;
          margin-bottom: 12px;
        }
        .policy-points {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .policy-points li {
          color: rgba(255,255,255,0.6);
          font-size: 14px;
          line-height: 1.6;
          padding: 7px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          gap: 8px;
          align-items: flex-start;
        }
        .policy-points li:last-child { border-bottom: none; }
        .policy-points li::before {
          content: '→';
          color: #FF6B00;
          font-weight: 700;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .policy-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 20px;
          color: #FF8C00;
          font-weight: 600;
          font-size: 13.5px;
          text-decoration: none;
          transition: gap 0.2s;
        }
        .policy-link:hover { gap: 10px; }

        /* ─── TESTIMONIALS ─── */
        .testimonials-section {
          padding: 96px 24px;
          background: var(--warm-white);
        }
        .testi-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 900px) {
          .testi-grid { grid-template-columns: 1fr; }
        }
        .testi-card {
          background: white;
          border: 1.5px solid #F0EDE8;
          border-radius: 22px;
          padding: 32px 28px;
          transition: all 0.3s;
        }
        .testi-card:hover {
          border-color: rgba(255,107,0,0.25);
          box-shadow: 0 16px 40px rgba(255,107,0,0.08);
          transform: translateY(-4px);
        }
        .testi-stars { font-size: 16px; margin-bottom: 16px; letter-spacing: 2px; }
        .testi-quote {
          color: #374151;
          font-size: 15px;
          line-height: 1.7;
          margin-bottom: 22px;
          font-style: italic;
        }
        .testi-quote::before { content: '"'; color: var(--orange); font-size: 28px; font-style: normal; font-weight: 700; line-height: 0; vertical-align: -0.4em; margin-right: 2px; }
        .testi-quote::after { content: '"'; color: var(--orange); font-size: 28px; font-style: normal; font-weight: 700; line-height: 0; vertical-align: -0.4em; margin-left: 2px; }
        .testi-author {
          display: flex;
          align-items: center;
          gap: 12px;
          border-top: 1px solid #F0EDE8;
          padding-top: 18px;
        }
        .testi-avatar {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #FF6B00, #FFB347);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 18px;
          color: white;
          flex-shrink: 0;
        }
        .testi-name {
          font-weight: 700;
          font-size: 15px;
          color: #0D0D0D;
        }
        .testi-city {
          font-size: 13px;
          color: #9CA3AF;
          font-weight: 500;
          margin-top: 2px;
        }
        .testi-earning {
          margin-left: auto;
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 800;
          color: var(--orange);
          white-space: nowrap;
        }

        /* ─── FAQ ─── */
        .faq-section {
          padding: 96px 24px;
          background: white;
        }
        .faq-list {
          max-width: 780px;
          margin: 0 auto;
        }
        .faq-item {
          border: 1.5px solid #F0EDE8;
          border-radius: 16px;
          margin-bottom: 12px;
          overflow: hidden;
          transition: border-color 0.3s;
        }
        .faq-item:hover { border-color: rgba(255,107,0,0.3); }
        .faq-q {
          padding: 22px 24px;
          font-weight: 700;
          font-size: 16px;
          color: #0D0D0D;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          gap: 12px;
        }
        .faq-q-icon {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: #FFF2E8;
          color: var(--orange);
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-weight: 700;
        }
        .faq-a {
          padding: 0 24px 22px;
          color: #6B7280;
          font-size: 14.5px;
          line-height: 1.7;
          border-top: 1px solid #F5F5F5;
          padding-top: 16px;
        }

        /* ─── CTA SECTION ─── */
        .cta-section {
          padding: 100px 24px;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FF6B00 100%);
          background-size: 200% 200%;
          animation: gradient-shift 6s ease infinite;
          position: relative;
          overflow: hidden;
          text-align: center;
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .cta-bg-circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.06);
        }
        .cta-h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 5vw, 58px);
          font-weight: 900;
          color: white;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 18px;
          position: relative;
          z-index: 1;
        }
        .cta-sub {
          color: rgba(255,255,255,0.82);
          font-size: 18px;
          margin-bottom: 40px;
          position: relative;
          z-index: 1;
        }
        .cta-btns {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }
        .btn-white {
          padding: 16px 36px;
          border-radius: 14px;
          background: white;
          color: var(--orange);
          font-weight: 800;
          font-size: 17px;
          text-decoration: none;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
          transition: all 0.3s;
        }
        .btn-white:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 40px rgba(0,0,0,0.2);
        }
        .btn-outline-white {
          padding: 15px 28px;
          border-radius: 14px;
          border: 2px solid rgba(255,255,255,0.5);
          color: white;
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          transition: all 0.3s;
        }
        .btn-outline-white:hover {
          background: rgba(255,255,255,0.12);
          border-color: white;
        }

        /* ─── FOOTER ─── */
        .footer {
          background: #050505;
          color: rgba(255,255,255,0.6);
          padding: 64px 24px 28px;
        }
        .footer-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 28px;
        }
        @media (max-width: 900px) {
          .footer-top { grid-template-columns: 1fr 1fr; gap: 32px; }
        }
        @media (max-width: 600px) {
          .footer-top { grid-template-columns: 1fr; }
        }
        .footer-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 800;
          color: white;
          margin-bottom: 12px;
        }
        .footer-logo-text span { color: var(--orange); }
        .footer-brand-desc {
          font-size: 14px;
          line-height: 1.7;
          color: rgba(255,255,255,0.45);
          max-width: 300px;
          margin-bottom: 20px;
        }
        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          color: rgba(255,255,255,0.5);
          margin-bottom: 8px;
        }
        .footer-col-title {
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: rgba(255,255,255,0.85);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 18px;
        }
        .footer-link {
          display: block;
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          font-size: 14px;
          margin-bottom: 10px;
          transition: color 0.2s;
        }
        .footer-link:hover { color: var(--orange); }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-badges {
          display: flex;
          gap: 8px;
        }
        .footer-badge {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.5);
          font-size: 11.5px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 6px;
        }

        /* ─── ANIMATIONS ─── */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .steps-connector { display: none; }
        }
      `}</style>

      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-glow-1" />
        <div className="hero-glow-2" />

        <div className="hero-inner">
          {/* Left Content */}
          <div>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              🇮🇳 India ka #1 Seller-Friendly Marketplace
            </div>

            <h1 className="hero-h1">
              Apna Dukan,<br />
              <span className="highlight">Poori India</span><br />
              Ka Customer
            </h1>

            <p className="hero-desc">
              Offline dukaan ki limit khatam karo. YourBaazar ke saath zero investment mein
              apne products pan-India sell karo — free registration, 24-hr product approval,
              aur weekly direct bank settlement.
            </p>

            <div className="hero-btns">
              <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="btn-primary">
                🚀 Free mein Seller Bano
              </Link>
              <Link href="/about" className="btn-secondary">
                Platform Dekho →
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="hero-stat-num">₹0</span>
                <span className="hero-stat-label">Registration Fee</span>
              </div>
              <div className="hero-stat-div" />
              <div className="hero-stat-item">
                <span className="hero-stat-num">24hr</span>
                <span className="hero-stat-label">Product Approval</span>
              </div>
              <div className="hero-stat-div" />
              <div className="hero-stat-item">
                <span className="hero-stat-num">Weekly</span>
                <span className="hero-stat-label">Bank Settlement</span>
              </div>
              <div className="hero-stat-div" />
              <div className="hero-stat-item">
                <span className="hero-stat-num">28+</span>
                <span className="hero-stat-label">States Coverage</span>
              </div>
            </div>
          </div>

          {/* Right — Dashboard Preview */}
          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-card-header">
                <div className="hero-card-dot" style={{ background: "#FF5F57" }} />
                <div className="hero-card-dot" style={{ background: "#FEBC2E" }} />
                <div className="hero-card-dot" style={{ background: "#28C840" }} />
                <span className="hero-card-title">Seller Dashboard — YourBaazar</span>
              </div>
              <div className="hero-card-body">
                <div className="dashboard-stat">
                  <div className="dashboard-stat-label">Is Mahine Ki Kamai</div>
                  <div className="dashboard-stat-val">₹48,250</div>
                  <span className="dashboard-stat-change">↑ +23% last month se</span>
                </div>
                <div className="dashboard-grid">
                  <div className="dashboard-mini">
                    <div className="dashboard-mini-label">Total Orders</div>
                    <div className="dashboard-mini-val orange">342</div>
                    <div className="dashboard-bar">
                      <div className="dashboard-bar-fill" style={{ width: "72%" }} />
                    </div>
                  </div>
                  <div className="dashboard-mini">
                    <div className="dashboard-mini-label">Pending Payout</div>
                    <div className="dashboard-mini-val">₹12,800</div>
                    <div className="dashboard-bar">
                      <div className="dashboard-bar-fill" style={{ width: "45%" }} />
                    </div>
                  </div>
                </div>
                <div className="notification-item">
                  <div className="notif-icon">📦</div>
                  <div>
                    <div className="notif-text">Naya order aaya — Rajesh Kumar, Delhi</div>
                    <div className="notif-time">2 minutes pehle</div>
                  </div>
                </div>
                <div className="notification-item">
                  <div className="notif-icon">💰</div>
                  <div>
                    <div className="notif-text">Settlement transfer — ₹8,400 credited</div>
                    <div className="notif-time">Aaj, Monday 9:15 AM</div>
                  </div>
                </div>
                <div className="notification-item">
                  <div className="notif-icon">✅</div>
                  <div>
                    <div className="notif-text">Product "Cotton Kurta" approved!</div>
                    <div className="notif-time">Kal, 14 ghante mein approved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TICKER ═══ */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: "inline-flex" }}>
              {[
                "🚀 Zero Registration Fee",
                "📦 Pan India Delivery",
                "💰 Weekly Settlements",
                "✅ 24 Hr Product Approval",
                "📱 Mobile App Available",
                "🔒 Secure Payments",
                "📈 Real-time Analytics",
                "🤝 Dedicated Seller Support",
              ].map((item, j) => (
                <div key={j} className="ticker-item">
                  {item}
                  <span className="ticker-dot" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══ STATS STRIP ═══ */}
      <section className="stats-strip">
        <div className="section-inner" style={{ textAlign: "center" }}>
          <div className="section-label">Platform Ke Saath Grow Karo</div>
          <h2 className="section-h2 dark" style={{ marginBottom: "48px" }}>
            Numbers Jo Trust Dilaate Hain
          </h2>
          <div className="stats-strip-inner">
            {[
              { icon: "🏪", num: "5,000+", label: "Active Sellers" },
              { icon: "📦", num: "50,000+", label: "Products Listed" },
              { icon: "🚚", num: "28", label: "States Covered" },
              { icon: "⭐", num: "4.8/5", label: "Seller Satisfaction" },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-icon">{s.icon}</span>
                <div className="stat-number">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROBLEM ═══ */}
      <section className="problem-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">Problem Samajhte Hain</div>
            <h2 className="section-h2 white">
              Offline Dukaan Ki<br />
              <span style={{ color: "#FF6B00" }}>Yahi Problems Hain</span>
            </h2>
            <p className="section-sub light" style={{ maxWidth: 560, margin: "0 auto 52px" }}>
              India mein lakhaaro local sellers aaj bhi in problemss se jhujh rahe hain.
              Time aa gaya hai inhe solve karne ka.
            </p>
          </div>
          <div className="problem-grid">
            {[
              {
                emoji: "📍",
                title: "Local Customers Ka Limit",
                desc: "Sirf aapke aas-paas ke log hi aapki dukaan jaante hain. Baaki India completely miss ho jaata hai. Growth ki ek badi wall hai yeh.",
              },
              {
                emoji: "💸",
                title: "High Rent, Low Margin",
                desc: "Physical shop ka kiraya, staff, electricity — sab milake margin ekdam squeeze ho jaati hai. Profit naam ka cheez bachti hi nahi.",
              },
              {
                emoji: "📵",
                title: "Amazon/Flipkart Mushkil Lagte Hain",
                desc: "Bade platforms pe entry confusing, fees hidden, aur rules complex. Small sellers ke liye yeh platforms overwhelming lagte hain.",
              },
              {
                emoji: "⏰",
                title: "Sirf Shop Hours Mein Sales",
                desc: "Aap sote ho, dukaan band hoti hai — sales bhi band. Online hone se 24/7 orders aate hain, aap sote sote bhi kamaate ho.",
              },
              {
                emoji: "📊",
                title: "Koi Data, Koi Analytics Nahi",
                desc: "Offline mein koi idea nahi ki kaunsa product popular hai, kaunsa slow. Data ke bina decisions blindly lene padte hain.",
              },
              {
                emoji: "🔄",
                title: "Payment Ka Chakkar",
                desc: "Udhaar, late payments, cheque bounce — cash flow hamesha tight rehta hai. Business grow karna toh door, survive karna bhi tough lagta hai.",
              },
            ].map((p, i) => (
              <div key={i} className="problem-card">
                <span className="problem-emoji">{p.emoji}</span>
                <div className="problem-title">{p.title}</div>
                <div className="problem-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES / SOLUTION ═══ */}
      <section className="features-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">YourBaazar Ka Solution</div>
            <h2 className="section-h2 dark">
              Yeh Sab Milega Aapko<br />
              <span style={{ color: "#FF6B00" }}>Bilkul Free Mein</span>
            </h2>
            <p className="section-sub gray" style={{ maxWidth: 560, margin: "0 auto 52px" }}>
              Ek complete platform jo aapko apni shop online lene se lekar, orders manage karne,
              payments receive karne tak — sab kuch ek jagah deta hai.
            </p>
          </div>
          <div className="features-grid">
            {[
              {
                icon: "🏪",
                title: "Easy Store Setup",
                desc: "Bina kisi technical knowledge ke minutes mein apna online store setup karo. Simple, fast, aur guided process.",
                tag: "5 mins mein live",
              },
              {
                icon: "📊",
                title: "Real-time Analytics",
                desc: "Kaunse products sell ho rahe hain, kahan se customers aa rahe hain, peak hours — sab kuch apne dashboard pe dekho.",
                tag: "Live data",
              },
              {
                icon: "💳",
                title: "Secure Payments",
                desc: "UPI, cards, net banking — har method supported. Payments secure hain aur weekly bank account mein transfer.",
                tag: "Weekly settlement",
              },
              {
                icon: "🚚",
                title: "Pan India Shipping",
                desc: "Hamari shipping partners se discounted rates aur timely delivery. Aap bas pack karo, baaki hum sambhaalenge.",
                tag: "28+ states",
              },
              {
                icon: "📱",
                title: "Mobile App Management",
                desc: "Chalte-firte apna store manage karo. Orders accept karo, inventory update karo, earnings dekho — phone pe sab.",
                tag: "Android & iOS",
              },
              {
                icon: "🛡️",
                title: "Enterprise Security",
                desc: "Aapka data, aapke customers ka data, aur transactions — sab enterprise-grade security se protected hain.",
                tag: "100% secure",
              },
            ].map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon-wrap">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
                <span className="feature-tag">{f.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="how-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">Simple Process</div>
            <h2 className="section-h2 white">
              Sirf 3 Steps Mein<br />
              <span style={{ color: "#FF6B00" }}>Online Ho Jao</span>
            </h2>
            <p className="section-sub light" style={{ maxWidth: 500, margin: "0 auto 56px" }}>
              Jitna simple socha tha, usse bhi simple hai. Koi complexity nahi, koi hidden step nahi.
            </p>
          </div>
          <div className="steps-container">
            <div className="steps-connector" />
            {[
              {
                num: "01",
                icon: "📝",
                title: "Register Karo — Free",
                desc: "YourBaazar Seller portal par free mein register karo. GST details, bank account, aur documents upload karo. 100% digital process.",
                time: "⏱ 10 minute ka kaam",
              },
              {
                num: "02",
                icon: "📸",
                title: "Products Upload Karo",
                desc: "Apne products ki photos, description, price aur stock add karo. Hamari team 24 ghante mein review karke live kar degi.",
                time: "✅ 24 hr approval",
              },
              {
                num: "03",
                icon: "💰",
                title: "Orders Aao, Kamaao",
                desc: "Orders aane lagte hain. Packs karo, dispatch karo. Har Friday tak ke orders ka payout Monday ko bank account mein.",
                time: "🏦 Monday ko payment",
              },
            ].map((s, i) => (
              <div key={i} className="step-card">
                <div className="step-num">{s.num}</div>
                <span className="step-icon">{s.icon}</span>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
                <span className="step-time">{s.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHO CAN SELL ═══ */}
      <section className="who-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">Sab Ke Liye</div>
            <h2 className="section-h2 dark">
              Aap Kuch Bhi Becho,<br />
              <span style={{ color: "#FF6B00" }}>Hum Support Karte Hain</span>
            </h2>
            <p className="section-sub gray" style={{ maxWidth: 540, margin: "0 auto 52px" }}>
              Chahe aap ghar se kapde bechte ho ya ek established brand — YourBaazar
              har type ke seller ke liye ready hai.
            </p>
          </div>
          <div className="category-grid">
            {[
              { emoji: "👕", name: "Clothing & Fashion", count: "Most Popular" },
              { emoji: "💄", name: "Beauty & Skincare", count: "Trending" },
              { emoji: "🏠", name: "Home & Kitchen", count: "High Demand" },
              { emoji: "📱", name: "Electronics", count: "Fast Moving" },
              { emoji: "🧸", name: "Toys & Kids", count: "Growing Fast" },
              { emoji: "🌿", name: "Organic & Health", count: "Premium Buyers" },
              { emoji: "🎨", name: "Handicrafts", count: "Unique Niche" },
              { emoji: "📚", name: "Books & Stationery", count: "Steady Sales" },
              { emoji: "👟", name: "Footwear", count: "High Volume" },
              { emoji: "🍎", name: "Food & Grocery", count: "Daily Orders" },
              { emoji: "⌚", name: "Watches & Jewellery", count: "High Margin" },
              { emoji: "🐾", name: "Pet Supplies", count: "Niche Market" },
            ].map((c, i) => (
              <div key={i} className="cat-card">
                <span className="cat-emoji">{c.emoji}</span>
                <div className="cat-name">{c.name}</div>
                <div className="cat-count">{c.count}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <p style={{ color: "#9CA3AF", fontSize: 15 }}>
              Aur bhi bahut saari categories available hain 🎯
            </p>
          </div>
        </div>
      </section>

      {/* ═══ POLICIES ═══ */}
      <section className="policies-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">Transparent Policies</div>
            <h2 className="section-h2 white">
              Koi Hidden Charges Nahi,<br />
              <span style={{ color: "#FF6B00" }}>Koi Surprise Nahi</span>
            </h2>
            <p className="section-sub light" style={{ maxWidth: 540, margin: "0 auto 52px" }}>
              Humari policies ekdam clear hain — jo likha hai, wahi hota hai. Seller ke saath koi dhoka nahi.
            </p>
          </div>
          <div className="policies-grid">
            {[
              {
                icon: "🚚",
                title: "Shipping & Delivery",
                points: [
                  "Hybrid model — customer + seller share shipping",
                  "Base shipping price aap khud set karte ho",
                  "₹1,500+ orders pe customer ke liye free shipping",
                  "Trusted carrier partners, pan-India delivery",
                  "YourBaazar branded packaging compulsory",
                ],
                link: "/delivery",
                linkText: "Delivery Policy Padho",
              },
              {
                icon: "💰",
                title: "Payment Settlement",
                points: [
                  "Weekly settlement cycle — bilkul on time",
                  "Friday tak orders → Monday ko bank transfer",
                  "Secure wallet-based payment system",
                  "Full transaction history dashboard mein",
                  "NEFT/IMPS/RTGS — aapki choice",
                ],
                link: "/payments",
                linkText: "Payment Details Dekho",
              },
              {
                icon: "🔄",
                title: "Returns & Refunds",
                points: [
                  "Returns valid reasons pe hi accept hoti hain",
                  "Reverse logistics YourBaazar handle karta hai",
                  "Product wapas aapke paas deliver hota hai",
                  "Refund adjustment settlement mein dikhta hai",
                  "Dashboard pe return status track karo",
                ],
                link: "/returns",
                linkText: "Returns Policy Padho",
              },
            ].map((p, i) => (
              <div key={i} className="policy-card">
                <span className="policy-icon">{p.icon}</span>
                <div className="policy-title">{p.title}</div>
                <ul className="policy-points">
                  {p.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
                <Link href={p.link} className="policy-link">
                  {p.linkText} <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="testimonials-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">Real Sellers, Real Results</div>
            <h2 className="section-h2 dark">
              Jo Sellers Pehle Se Hain,<br />
              <span style={{ color: "#FF6B00" }}>Woh Kya Kehte Hain</span>
            </h2>
            <p className="section-sub gray" style={{ maxWidth: 500, margin: "0 auto 52px" }}>
              Modinagar se lekar Meerut, Delhi, Lucknow tak — sellers grow kar rahe hain YourBaazar ke saath.
            </p>
          </div>
          <div className="testi-grid">
            {[
              {
                stars: "⭐⭐⭐⭐⭐",
                quote: "Pehle sirf apne mohalle mein bechta tha. YourBaazar join karne ke 2 mahine mein UP, Delhi, Haryana — sab jagah se orders aane lage. Income double ho gayi hai!",
                name: "Ravi Sharma",
                city: "Modinagar, UP",
                initial: "R",
                earning: "₹65K/mo",
              },
              {
                stars: "⭐⭐⭐⭐⭐",
                quote: "Registration se lekar pehla order aane tak sirf 4 din lage. Process itna smooth tha ki believe hi nahi hua. Support team bhi ekdam responsive hai.",
                name: "Priya Agarwal",
                city: "Meerut, UP",
                initial: "P",
                earning: "₹42K/mo",
              },
              {
                stars: "⭐⭐⭐⭐⭐",
                quote: "Ghar se handmade products bechti hoon. YourBaazar ne mujhe ek real business owner feel karaya. Payments time pe aati hain, koi stress nahi.",
                name: "Sunita Devi",
                city: "Hapur, UP",
                initial: "S",
                earning: "₹28K/mo",
              },
            ].map((t, i) => (
              <div key={i} className="testi-card">
                <div className="testi-stars">{t.stars}</div>
                <p className="testi-quote">{t.quote}</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.initial}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-city">📍 {t.city}</div>
                  </div>
                  <div className="testi-earning">{t.earning}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="faq-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-label">Common Questions</div>
            <h2 className="section-h2 dark" style={{ marginBottom: "48px" }}>
              Jo Pooche Jaate Hain<br />
              <span style={{ color: "#FF6B00" }}>Woh Answers Yahan Hain</span>
            </h2>
          </div>
          <div className="faq-list">
            {[
              {
                q: "Seller register karne ke liye koi fee lagti hai?",
                a: "Bilkul nahi! YourBaazar pe seller registration 100% free hai. Koi joining fee, koi subscription fee — kuch bhi nahi. Aap free mein join karo, products upload karo, aur sell karna start karo.",
              },
              {
                q: "Mujhe kaun kaun se documents chahiye register karne ke liye?",
                a: "Aapko GST number, bank account details, aur valid identity/address proof (Aadhar, PAN) ki zaroorat hogi. Agar GST nahi hai toh bhi koi tension nhi GST ek limit k baad hi cahaiye .",
              },
              {
                q: "Product approval mein kitna time lagta hai?",
                a: "Hum 24 ghante mein product review karte hain. Approval ke baad agle 24 ghante mein aapka product YourBaazar marketplace pe live ho jaata hai. Matlab max 48 hours mein aap sell kar sakte ho!",
              },
              {
                q: "Payment kab aur kaise milega?",
                a: "Payments weekly milti hain. Friday raat tak jo orders deliver aur accept hue hain, unka settlement Saturday-Sunday ko process hota hai aur Monday ko direct aapke bank account mein transfer hota hai — NEFT/IMPS ke through.",
              },
              {
                q: "Agar customer return kare toh seller ko kya karna padega?",
                a: "Valid return requests (damaged, wrong, defective product) aapko accept karni hogi. Reverse logistics YourBaazar handle karta hai. Product aapke paas wapas aata hai aur refund amount agle settlement mein adjust ho jaati hai.",
              },
              {
                q: "Shipping charges kaun pay karta hai?",
                a: "YourBaazar hybrid shipping model follow karta hai. Aap ek base shipping price set karte ho jo customer pay karta hai. Agar actual shipping zyada hoti hai toh woh excess aap pay karte ho. ₹1,500+ ke orders pe customer ke liye shipping free hoti hai.",
              },
            ].map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">
                  {f.q}
                  <div className="faq-q-icon">+</div>
                </div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="cta-section">
        <div className="cta-bg-circle" style={{ width: 600, height: 600, top: -200, right: -100, opacity: 1 }} />
        <div className="cta-bg-circle" style={{ width: 400, height: 400, bottom: -150, left: -80, opacity: 1 }} />
        <h2 className="cta-h2">
          Ab Ek Second Bhi<br />
          Mat Wasto Karo! ⚡
        </h2>
        <p className="cta-sub">
          Aaj free register karo. Koi risk nahi, koi fees nahi — sirf growth.
        </p>
        <div className="cta-btns">
          <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="btn-white">
            🚀 Abhi Seller Bano — Free
          </Link>
          <Link href="https://yourbaazar.com/seller/seller/login/" target="_blank" className="btn-outline-white">
            Already Registered? Login →
          </Link>
        </div>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, marginTop: 24, position: "relative", zIndex: 1 }}>
          📍 Modinagar, Uttar Pradesh &nbsp;|&nbsp; 📞 +91-9758464721 &nbsp;|&nbsp; ✉️ sellersupport@yourbaazarseller.com
        </p>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-logo-text">Your<span>Baazar</span></div>
              <p className="footer-brand-desc">
                India ke local sellers ko online lane ka mission hai humara.
                Zero investment, pan-India reach, aur seller-first approach — yahi hai YourBaazar.
              </p>
              <div className="footer-contact-item">📍 Modinagar, Uttar Pradesh</div>
              <div className="footer-contact-item">📞 +91-9758464721</div>
              <div className="footer-contact-item">✉️ sellersupport@yourbaazarseller.com</div>
            </div>
            <div>
              <div className="footer-col-title">Pages</div>
              <Link href="/" className="footer-link">Home</Link>
              <Link href="/about" className="footer-link">About Us</Link>
              <Link href="/contact" className="footer-link">Start Selling</Link>
              <Link href="/payments" className="footer-link">Payments</Link>
              <Link href="/delivery" className="footer-link">Delivery</Link>
              <Link href="/returns" className="footer-link">Returns</Link>
            </div>
            <div>
              <div className="footer-col-title">Seller</div>
              <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="footer-link">Register</Link>
              <Link href="https://yourbaazar.com/seller/seller/login/" target="_blank" className="footer-link">Login</Link>
              <Link href="https://yourbaazar.com/seller/sellers_privacy_policy/" target="_blank" className="footer-link">Seller Policy</Link>
              <Link href="https://yourbaazar.com/about_us/" target="_blank" className="footer-link">About YourBaazar</Link>
            </div>
            <div>
              <div className="footer-col-title">Support</div>
              <Link href="https://yourbaazar.com/contact_us/" target="_blank" className="footer-link">Help Center</Link>
              <Link href="/contact" className="footer-link">Contact Us</Link>
              <Link href="/returns" className="footer-link">Return Policy</Link>
              <Link href="/delivery" className="footer-link">Shipping Info</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <div>© 2026 YourBaazar. All rights reserved. | Made with ❤️ for Indian Sellers</div>
            <div className="footer-badges">
              <span className="footer-badge">🔒 Secure</span>
              <span className="footer-badge">✅ GST Compliant</span>
              <span className="footer-badge">🇮🇳 Made in India</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}