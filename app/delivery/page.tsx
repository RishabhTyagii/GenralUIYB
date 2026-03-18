import Link from "next/link";

export const metadata = {
  title: "Pan India Delivery & Shipping Policy | YourBaazar Seller",
  description:
    "YourBaazar ka hybrid shipping model — 28+ states, 19,000+ pin codes, 2-5 day delivery. Transparent shipping rates, packaging guidelines, real-time order tracking. Seller ke liye complete guide.",
  keywords: [
    "yourbaazar delivery policy", "pan india shipping seller platform",
    "ecommerce delivery india 28 states", "yourbaazar shipping charges",
    "seller shipping policy india", "hybrid shipping model ecommerce india",
    "online seller delivery india", "free shipping threshold 1500 india",
    "seller packaging guidelines india", "yourbaazar real-time tracking",
    "courier partner seller india", "yourbaazar pincode delivery",
    "seller dispatch guidelines india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/delivery/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/delivery/",
    siteName: "YourBaazar",
    title: "Pan India Delivery & Shipping | YourBaazar Seller",
    description: "28+ states, 19,000+ pincodes. Hybrid model, transparent rates, real-time tracking.",
    images: [{ url: "https://yourbaazar.com/og-delivery.jpg", width: 1200, height: 630, alt: "YourBaazar Pan India Delivery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pan India Delivery & Shipping | YourBaazar Seller",
    description: "28+ states, 19,000+ pincodes. Hybrid model, transparent rates.",
    images: ["https://yourbaazar.com/og-delivery.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

function DeliveryJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/delivery/#webpage",
        url: "https://yourbaazar.com/seller/delivery/",
        name: "Pan India Delivery & Shipping Policy | YourBaazar Seller",
        description: "Hybrid shipping model, 28+ states, 19000+ pincodes, real-time tracking, transparent rates.",
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Delivery", item: "https://yourbaazar.com/seller/delivery/" },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "YourBaazar shipping model kaise kaam karta hai?", acceptedAnswer: { "@type": "Answer", text: "Hybrid model — seller ek base shipping price set karta hai jo customer pay karta hai. Agar actual shipping zyada hai toh difference seller pay karta hai. ₹1,500+ ke orders pe customer ke liye shipping free hoti hai." } },
          { "@type": "Question", name: "YourBaazar kitne states mein deliver karta hai?", acceptedAnswer: { "@type": "Answer", text: "YourBaazar India ke 28+ states aur 19,000+ pin codes mein deliver karta hai — local same-day se lekar extended zones tak 3-5 din mein." } },
          { "@type": "Question", name: "Seller ko order dispatch karne mein kitna time hai?", acceptedAnswer: { "@type": "Answer", text: "Order aane ke 24-48 ghante mein dispatch karna best practice hai. Late dispatch se seller performance score impact hota hai." } },
          { "@type": "Question", name: "YourBaazar branded packaging compulsory hai kya?", acceptedAnswer: { "@type": "Answer", text: "Haan, har parcel pe YourBaazar branded tape ya packaging compulsory hai. Isse brand trust badhta hai aur returns kam hote hain." } },
        ],
      },
      {
        "@type": "ShippingDeliveryTime",
        businessDays: { "@type": "QuantitativeValue", minValue: 2, maxValue: 5 },
        handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 5, unitCode: "DAY" },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Delivery() {
  return (
    <main style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0D0D0D", overflowX: "hidden" }}>
      <DeliveryJsonLd />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        :root {
          --orange: #FF6B00;
          --orange2: #FF8C00;
          --dark: #0D0D0D;
          --warm: #FFFBF7;
        }

        /* ─── HERO ─── */
        .hero {
          background: linear-gradient(155deg, #0D0D0D 0%, #140800 55%, #0D0D0D 100%);
          padding: 96px 24px 88px;
          position: relative; overflow: hidden;
          text-align: center;
        }
        .hero-mesh {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,107,0,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,0,0.055) 1px, transparent 1px);
          background-size: 52px 52px;
          mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 40%, transparent 80%);
        }
        .hero-orb {
          position: absolute; border-radius: 50%;
          background: radial-gradient(ellipse, rgba(255,107,0,0.18) 0%, transparent 65%);
          pointer-events: none;
        }
        .hero-inner {
          position: relative; z-index: 10;
          max-width: 860px; margin: 0 auto;
        }
        .chip {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,107,0,0.12);
          border: 1px solid rgba(255,107,0,0.25);
          color: #FF8C00; font-size: 12.5px; font-weight: 700;
          padding: 7px 18px; border-radius: 99px;
          letter-spacing: 1px; text-transform: uppercase;
          margin-bottom: 22px;
          animation: up 0.5s ease both;
        }
        .chip-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #FF6B00;
          animation: blink 1.4s infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.2} }

        .hero-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(38px, 5.8vw, 66px);
          font-weight: 900; line-height: 1.06;
          letter-spacing: -1.5px; color: white;
          margin-bottom: 20px;
          animation: up 0.55s ease 0.1s both;
        }
        .hero-h1 em {
          font-style: normal;
          background: linear-gradient(90deg, #FF6B00, #FFB347);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-p {
          color: rgba(255,255,255,0.6); font-size: 18px;
          line-height: 1.72; max-width: 620px; margin: 0 auto 44px;
          animation: up 0.55s ease 0.18s both;
        }

        /* Map visual strip */
        .map-strip {
          position: relative; margin: 0 auto;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px; padding: 28px 32px;
          max-width: 820px;
          animation: up 0.55s ease 0.28s both;
          backdrop-filter: blur(12px);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        @media(max-width:700px){ .map-strip{ grid-template-columns:repeat(2,1fr); } }
        .map-stat {
          text-align: center; padding: 16px 10px;
          border-right: 1px solid rgba(255,255,255,0.07);
        }
        .map-stat:last-child { border-right: none; }
        @media(max-width:700px){
          .map-stat:nth-child(2){ border-right:none; }
        }
        .map-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 30px; font-weight: 900; color: #FF8C00;
          line-height: 1;
        }
        .map-stat-label {
          color: rgba(255,255,255,0.48); font-size: 13px;
          font-weight: 500; margin-top: 4px;
        }

        /* ─── COMMONS ─── */
        .sec { padding: 88px 24px; }
        .wrap { max-width: 1100px; margin: 0 auto; }
        .tag {
          display: inline-block;
          background: rgba(255,107,0,0.1);
          border: 1px solid rgba(255,107,0,0.18);
          color: var(--orange); font-size: 11.5px; font-weight: 700;
          padding: 5px 14px; border-radius: 99px;
          letter-spacing: 1.3px; text-transform: uppercase; margin-bottom: 14px;
        }
        .tag.light {
          background: rgba(255,107,0,0.12);
          border-color: rgba(255,107,0,0.25);
          color: #FF8C00;
        }
        .h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 3.8vw, 46px);
          font-weight: 800; line-height: 1.1;
          letter-spacing: -1px; margin-bottom: 12px;
        }
        .h2.dark { color: #0D0D0D; }
        .h2.white { color: white; }
        .h2 span { color: var(--orange); }
        .sub {
          font-size: 16.5px; line-height: 1.72;
          max-width: 540px; margin-bottom: 52px;
        }
        .sub.gray { color: #6B7280; }
        .sub.muted { color: rgba(255,255,255,0.55); }
        .center { text-align: center; }
        .center .sub { margin-left: auto; margin-right: auto; }

        /* ─── HYBRID MODEL ─── */
        .hybrid-sec { background: var(--warm); }
        .hybrid-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 52px; align-items: center;
        }
        @media(max-width:860px){ .hybrid-grid{ grid-template-columns:1fr; gap:40px; } }

        .model-visual {
          background: linear-gradient(145deg, #1a0800, #0D0D0D);
          border-radius: 28px; padding: 36px;
          box-shadow: 0 32px 72px rgba(0,0,0,0.22);
          position: relative; overflow: hidden;
        }
        .model-bg { position:absolute; border-radius:50%; background:rgba(255,107,0,0.07); }
        .model-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px; font-weight: 800; color: white;
          margin-bottom: 24px; position: relative; z-index: 1;
          display: flex; align-items: center; gap: 10px;
        }
        .model-title-badge {
          background: rgba(255,107,0,0.15);
          border: 1px solid rgba(255,107,0,0.3);
          color: #FF8C00; font-size: 12px; font-weight: 700;
          padding: 3px 10px; border-radius: 99px;
        }
        .model-row {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px; padding: 18px 20px;
          margin-bottom: 10px; position: relative; z-index: 1;
          display: flex; gap: 14px; align-items: flex-start;
        }
        .model-row-icon {
          width: 42px; height: 42px; flex-shrink: 0;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 19px;
        }
        .model-row-icon.orange { background: rgba(255,107,0,0.15); }
        .model-row-icon.green { background: rgba(34,197,94,0.12); }
        .model-row-icon.blue { background: rgba(59,130,246,0.12); }
        .model-row-title {
          font-weight: 700; color: white; font-size: 15px; margin-bottom: 3px;
        }
        .model-row-desc {
          color: rgba(255,255,255,0.52); font-size: 13px; line-height: 1.5;
        }
        .model-row-pill {
          margin-left: auto; flex-shrink: 0;
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 800;
          padding: 6px 14px; border-radius: 10px; align-self: center;
        }
        .model-row-pill.orange { background: rgba(255,107,0,0.15); color: #FF8C00; }
        .model-row-pill.green { background: rgba(34,197,94,0.12); color: #4ade80; }

        .hybrid-points { }
        .hp-item {
          display: flex; gap: 16px; align-items: flex-start;
          padding: 20px 0; border-bottom: 1px solid #F0EDE8;
        }
        .hp-item:last-child { border-bottom: none; }
        .hp-icon {
          width: 50px; height: 50px; flex-shrink: 0;
          border-radius: 14px;
          background: linear-gradient(135deg, #FFF2E8, #FFE0CC);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; transition: all 0.3s;
        }
        .hp-item:hover .hp-icon {
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
        }
        .hp-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px; font-weight: 700; color: #0D0D0D; margin-bottom: 5px;
        }
        .hp-desc { color: #6B7280; font-size: 14px; line-height: 1.62; }

        /* ─── PROCESS ─── */
        .process-sec { background: #0D0D0D; }
        .process-steps {
          display: grid; grid-template-columns: repeat(5, 1fr);
          gap: 0; position: relative;
        }
        @media(max-width:900px){ .process-steps{ grid-template-columns:1fr; } }
        .process-connector {
          position: absolute; top: 44px; left: 10%; right: 10%;
          height: 2px;
          background: linear-gradient(90deg, #FF6B00 0%, #FFB347 50%, rgba(255,107,0,0.25) 100%);
          z-index: 0;
        }
        @media(max-width:900px){ .process-connector{ display:none; } }
        .ps-card {
          position: relative; z-index: 1;
          text-align: center; padding: 0 12px 32px;
        }
        .ps-num-wrap {
          width: 88px; height: 88px; margin: 0 auto 20px;
          border-radius: 24px;
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          display: flex; align-items: center; justify-content: center;
          flex-direction: column;
          box-shadow: 0 10px 30px rgba(255,107,0,0.4);
          transition: all 0.3s;
        }
        .ps-card:hover .ps-num-wrap {
          transform: translateY(-6px) scale(1.06);
          box-shadow: 0 18px 44px rgba(255,107,0,0.5);
        }
        .ps-emoji { font-size: 32px; }
        .ps-title {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 700; color: white; margin-bottom: 8px;
        }
        .ps-desc { color: rgba(255,255,255,0.48); font-size: 13px; line-height: 1.6; }
        .ps-step-label {
          display: inline-block;
          background: rgba(255,107,0,0.1);
          border: 1px solid rgba(255,107,0,0.2);
          color: #FF8C00; font-size: 11px; font-weight: 700;
          padding: 3px 10px; border-radius: 99px;
          letter-spacing: 1px; text-transform: uppercase;
          margin-bottom: 14px;
        }

        /* ─── ZONES ─── */
        .zones-sec { background: white; }
        .zones-visual {
          background: var(--warm);
          border: 1.5px solid #F0EDE8;
          border-radius: 28px; overflow: hidden;
          max-width: 960px; margin: 0 auto;
          box-shadow: 0 16px 48px rgba(0,0,0,0.06);
        }
        .zones-header {
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          padding: 22px 32px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
        }
        .zones-header-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 800; color: white;
          display: flex; align-items: center; gap: 10px;
        }
        .zones-header-sub { color: rgba(255,255,255,0.78); font-size: 14px; }
        .zones-header-badge {
          background: rgba(255,255,255,0.2);
          color: white; font-size: 13px; font-weight: 700;
          padding: 7px 16px; border-radius: 10px;
        }
        .zones-table { width: 100%; border-collapse: collapse; }
        .zones-table th {
          background: rgba(255,107,0,0.07);
          padding: 14px 24px;
          text-align: left; font-size: 12px; font-weight: 700;
          color: var(--orange); letter-spacing: 1px; text-transform: uppercase;
        }
        .zones-table td {
          padding: 16px 24px; font-size: 14.5px;
          border-bottom: 1px solid #F0EDE8;
          vertical-align: middle;
        }
        .zones-table tr:last-child td { border-bottom: none; }
        .zones-table tr:hover td { background: rgba(255,107,0,0.03); }
        .zone-badge {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 12.5px; font-weight: 700;
          padding: 5px 12px; border-radius: 99px;
        }
        .zone-badge.z1 { background: rgba(34,197,94,0.1); color: #16a34a; border: 1px solid rgba(34,197,94,0.2); }
        .zone-badge.z2 { background: rgba(59,130,246,0.1); color: #2563eb; border: 1px solid rgba(59,130,246,0.2); }
        .zone-badge.z3 { background: rgba(255,107,0,0.1); color: var(--orange); border: 1px solid rgba(255,107,0,0.2); }
        .zone-badge.z4 { background: rgba(168,85,247,0.1); color: #7c3aed; border: 1px solid rgba(168,85,247,0.2); }
        .zone-speed {
          font-weight: 700; color: #0D0D0D; font-size: 15px;
        }
        .zone-states {
          color: #9CA3AF; font-size: 13px;
        }
        .zone-price { font-weight: 700; color: var(--orange); }
        @media(max-width:700px){
          .zones-table thead { display:none; }
          .zones-table td { display:block; padding: 8px 18px; }
          .zones-table tr { display:block; border-bottom: 2px solid #F0EDE8; padding: 12px 0; }
        }

        /* ─── SHIPPING CALC ─── */
        .ship-calc-sec { background: var(--warm); }
        .ship-calc-box {
          max-width: 900px; margin: 0 auto;
          background: white;
          border: 2px solid #F0EDE8;
          border-radius: 28px; overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.06);
        }
        .scc-header {
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          padding: 26px 36px;
          display: flex; align-items: center; gap: 16px;
        }
        .scc-icon {
          width: 52px; height: 52px; border-radius: 14px;
          background: rgba(255,255,255,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 26px;
        }
        .scc-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 800; color: white;
        }
        .scc-sub { color: rgba(255,255,255,0.75); font-size: 14px; margin-top: 2px; }
        .scc-body {
          padding: 36px;
          display: grid; grid-template-columns: 1fr 1fr; gap: 28px;
        }
        @media(max-width:680px){
          .scc-body{ grid-template-columns:1fr; padding:24px; }
          .scc-header{ padding:22px 24px; }
        }
        .scc-scenario {
          background: #FFFBF7; border: 1.5px solid #F0EDE8;
          border-radius: 18px; padding: 24px;
        }
        .scc-title2 {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 700; color: #0D0D0D;
          margin-bottom: 18px;
          display: flex; align-items: center; gap: 8px;
        }
        .scc-row {
          display: flex; justify-content: space-between;
          padding: 9px 0; border-bottom: 1px dashed #EEE;
          font-size: 14px;
        }
        .scc-row:last-of-type { border-bottom: none; }
        .scc-row-label { color: #6B7280; font-weight: 500; }
        .scc-row-val { font-weight: 700; color: #0D0D0D; }
        .scc-row-val.green { color: #16a34a; }
        .scc-row-val.red { color: #dc2626; }
        .scc-total {
          display: flex; justify-content: space-between; align-items: center;
          background: linear-gradient(135deg, rgba(255,107,0,0.08), rgba(255,140,0,0.04));
          border: 1.5px solid rgba(255,107,0,0.18);
          border-radius: 12px; padding: 14px 16px; margin-top: 14px;
        }
        .scc-total-label {
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 800; color: #0D0D0D;
        }
        .scc-total-val {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 900; color: var(--orange);
        }
        .scc-total-val.green {
          color: #16a34a;
        }

        /* ─── FREE SHIPPING BANNER ─── */
        .free-ship-banner {
          background: linear-gradient(135deg, #052e16, #064e3b);
          border: 1px solid rgba(34,197,94,0.2);
          border-radius: 20px; padding: 28px 32px;
          display: flex; align-items: center; gap: 24px;
          max-width: 860px; margin: 32px auto 0;
          box-shadow: 0 16px 40px rgba(0,0,0,0.1);
          flex-wrap: wrap;
        }
        .free-ship-icon {
          width: 64px; height: 64px; flex-shrink: 0;
          border-radius: 18px;
          background: rgba(34,197,94,0.15);
          display: flex; align-items: center; justify-content: center;
          font-size: 30px;
        }
        .free-ship-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 800; color: #4ade80; margin-bottom: 4px;
        }
        .free-ship-desc { color: rgba(255,255,255,0.62); font-size: 14.5px; line-height: 1.55; }
        .free-ship-badge {
          margin-left: auto; flex-shrink: 0;
          background: rgba(34,197,94,0.15);
          border: 1.5px solid rgba(34,197,94,0.3);
          color: #4ade80;
          font-family: 'Syne', sans-serif;
          font-size: 28px; font-weight: 900;
          padding: 12px 24px; border-radius: 14px;
        }
        @media(max-width:600px){ .free-ship-badge{ margin-left:0; } }

        /* ─── PACKAGING ─── */
        .pack-sec { background: #0D0D0D; }
        .pack-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
        }
        @media(max-width:768px){ .pack-grid{ grid-template-columns:1fr; } }
        .pack-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 22px; padding: 32px 26px;
          transition: all 0.3s;
        }
        .pack-card:hover {
          background: rgba(255,107,0,0.05);
          border-color: rgba(255,107,0,0.22);
          transform: translateY(-5px);
        }
        .pack-icon { font-size: 40px; display: block; margin-bottom: 16px; }
        .pack-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 700; color: white; margin-bottom: 10px;
        }
        .pack-desc { color: rgba(255,255,255,0.52); font-size: 14px; line-height: 1.65; }
        .pack-rule {
          margin-top: 18px;
          background: rgba(255,107,0,0.08);
          border: 1px solid rgba(255,107,0,0.18);
          border-radius: 10px; padding: 10px 14px;
          color: #FF8C00; font-size: 13px; font-weight: 600;
          display: flex; align-items: flex-start; gap: 6px;
        }

        /* ─── TRACKING ─── */
        .track-sec { background: white; }
        .track-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 48px;
          align-items: center;
        }
        @media(max-width:860px){ .track-grid{ grid-template-columns:1fr; } }

        .track-ui {
          background: linear-gradient(145deg, #1a0800, #0D0D0D);
          border-radius: 28px; padding: 32px;
          box-shadow: 0 30px 70px rgba(0,0,0,0.2);
          position: relative; overflow: hidden;
        }
        .track-ui-bg { position:absolute; border-radius:50%; background:rgba(255,107,0,0.07); }
        .track-header {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 24px; position: relative; z-index: 1;
        }
        .track-header-icon {
          width: 44px; height: 44px; border-radius: 12px;
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
        }
        .track-header-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px; font-weight: 800; color: white;
        }
        .track-header-id { color: rgba(255,255,255,0.4); font-size: 12px; }
        .track-progress {
          background: rgba(255,255,255,0.06);
          border-radius: 99px; height: 8px;
          margin-bottom: 28px; overflow: hidden;
          position: relative; z-index: 1;
        }
        .track-progress-fill {
          height: 100%; border-radius: 99px;
          background: linear-gradient(90deg, #FF6B00, #FFB347);
          width: 75%;
          animation: progress-in 1.5s ease 0.5s both;
        }
        @keyframes progress-in { from{ width:0 } }
        .track-progress-label {
          display: flex; justify-content: space-between;
          color: rgba(255,255,255,0.35); font-size: 11px; font-weight: 600;
          text-transform: uppercase; letter-spacing: 0.8px;
          margin-top: 6px; position: relative; z-index: 1;
        }
        .track-steps { position: relative; z-index: 1; }
        .track-step {
          display: flex; gap: 14px; align-items: flex-start;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .track-step:last-child { border-bottom: none; }
        .track-step-dot {
          width: 36px; height: 36px; flex-shrink: 0;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
        }
        .track-step-dot.done { background: rgba(34,197,94,0.15); }
        .track-step-dot.active { background: rgba(255,107,0,0.18); }
        .track-step-dot.pending { background: rgba(255,255,255,0.06); }
        .track-step-title {
          color: white; font-size: 14px; font-weight: 600; margin-bottom: 2px;
        }
        .track-step-title.pending { color: rgba(255,255,255,0.35); }
        .track-step-time { color: rgba(255,255,255,0.35); font-size: 12px; }
        .track-step-badge {
          margin-left: auto; flex-shrink: 0;
          font-size: 11px; font-weight: 700;
          padding: 3px 9px; border-radius: 99px;
        }
        .track-step-badge.done { background: rgba(34,197,94,0.12); color: #4ade80; }
        .track-step-badge.active {
          background: rgba(255,107,0,0.12); color: #FF8C00;
          animation: pulse-glow 1.5s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%,100%{ box-shadow:0 0 0 0 rgba(255,107,0,0); }
          50%{ box-shadow:0 0 0 5px rgba(255,107,0,0.2); }
        }

        .track-features { }
        .tf-item {
          display: flex; gap: 16px; align-items: flex-start;
          padding: 20px 0; border-bottom: 1px solid #F0EDE8;
        }
        .tf-item:last-child { border-bottom: none; }
        .tf-icon {
          width: 50px; height: 50px; flex-shrink: 0;
          border-radius: 14px;
          background: linear-gradient(135deg, #FFF2E8, #FFE0CC);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; transition: all 0.3s;
        }
        .tf-item:hover .tf-icon { background: linear-gradient(135deg, #FF6B00, #FF8C00); }
        .tf-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px; font-weight: 700; color: #0D0D0D; margin-bottom: 5px;
        }
        .tf-desc { color: #6B7280; font-size: 14px; line-height: 1.62; }

        /* ─── DO/DONT ─── */
        .rules-sec { background: var(--warm); }
        .rules-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 28px;
        }
        @media(max-width:768px){ .rules-grid{ grid-template-columns:1fr; } }
        .rules-box {
          border-radius: 24px; padding: 32px 28px;
        }
        .rules-box.do {
          background: rgba(34,197,94,0.06);
          border: 1.5px solid rgba(34,197,94,0.2);
        }
        .rules-box.dont {
          background: rgba(239,68,68,0.05);
          border: 1.5px solid rgba(239,68,68,0.15);
        }
        .rules-box-title {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 800;
          display: flex; align-items: center; gap: 10px; margin-bottom: 22px;
        }
        .rules-box-title.do { color: #16a34a; }
        .rules-box-title.dont { color: #dc2626; }
        .rule-item {
          display: flex; gap: 12px; align-items: flex-start;
          padding: 12px 0; border-bottom: 1px solid rgba(0,0,0,0.06);
          font-size: 14.5px; line-height: 1.6;
        }
        .rule-item:last-child { border-bottom: none; }
        .rule-item.do { color: #374151; }
        .rule-item.dont { color: #374151; }
        .rule-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }

        /* ─── CTA ─── */
        .cta-sec {
          background: linear-gradient(135deg, #FF6B00, #FF8C00, #FF6B00);
          background-size: 200%; animation: grad 5s ease infinite;
          padding: 96px 24px; text-align: center;
          position: relative; overflow: hidden;
        }
        @keyframes grad { 0%,100%{background-position:0 50%} 50%{background-position:100% 50%} }
        .cta-orb {
          position: absolute; border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .cta-h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 4.5vw, 52px);
          font-weight: 900; color: white;
          letter-spacing: -1px; margin-bottom: 14px;
          position: relative; z-index: 1;
        }
        .cta-p {
          color: rgba(255,255,255,0.8); font-size: 18px;
          margin-bottom: 36px; position: relative; z-index: 1;
        }
        .cta-btns {
          display: flex; gap: 14px; justify-content: center;
          flex-wrap: wrap; position: relative; z-index: 1;
        }
        .btn-white {
          padding: 16px 36px; border-radius: 14px;
          background: white; color: var(--orange);
          font-weight: 800; font-size: 16px; text-decoration: none;
          box-shadow: 0 8px 28px rgba(0,0,0,0.14);
          transition: all 0.3s;
        }
        .btn-white:hover { transform:translateY(-3px); box-shadow:0 14px 36px rgba(0,0,0,0.2); }
        .btn-ghost {
          padding: 15px 28px; border-radius: 14px;
          border: 2px solid rgba(255,255,255,0.45);
          color: white; font-weight: 700; font-size: 16px;
          text-decoration: none; transition: all 0.3s;
        }
        .btn-ghost:hover { background: rgba(255,255,255,0.1); border-color: white; }

        @keyframes up {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ══════ HERO ══════ */}
      <section className="hero">
        <div className="hero-mesh" />
        <div className="hero-orb" style={{ width: 800, height: 800, top: -350, left: "50%", transform: "translateX(-50%)" }} />

        <div className="hero-inner">
          <div className="chip"><span className="chip-dot" /> 🚚 Delivery System</div>
          <h1 className="hero-h1">
            Aapka Saman,<br />
            <em>Poore India Mein</em>
          </h1>
          <p className="hero-p">
            YourBaazar ke trusted shipping partners ke through aapke products
            Kashmir se Kanyakumari — har kone tak pahunch sakte hain.
            Fast, secure, aur affordable hybrid model ke saath.
          </p>

          <div className="map-strip">
            {[
              { num: "28+", label: "States Covered" },
              { num: "19,000+", label: "Pin Codes" },
              { num: "2–5", label: "Days Avg Delivery" },
              { num: "98%", label: "Delivery Success Rate" },
            ].map((s, i) => (
              <div key={i} className="map-stat">
                <div className="map-stat-num">{s.num}</div>
                <div className="map-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ HYBRID MODEL ══════ */}
      <section className="sec hybrid-sec">
        <div className="wrap">
          <div className="hybrid-grid">
            {/* Visual */}
            <div>
              <div className="model-visual">
                <div className="model-bg" style={{ width: 320, height: 320, top: -80, right: -60 }} />
                <div className="model-bg" style={{ width: 200, height: 200, bottom: -60, left: -40 }} />

                <div className="model-title">
                  Hybrid Shipping Model
                  <span className="model-title-badge">YourBaazar Exclusive</span>
                </div>

                {[
                  {
                    icon: "👤", iconClass: "blue",
                    title: "Customer Pay Karta Hai",
                    desc: "Base shipping price jo aapne set ki hai",
                    pill: "Base Amount", pillClass: "orange",
                  },
                  {
                    icon: "🏪", iconClass: "orange",
                    title: "Aap Pay Karte Ho",
                    desc: "Sirf agar actual cost base se zyada ho",
                    pill: "Difference Only", pillClass: "orange",
                  },
                  {
                    icon: "🎯", iconClass: "green",
                    title: "₹1,500+ Orders",
                    desc: "Customer ke liye full free — shipping cost aapki",
                    pill: "Free for Customer", pillClass: "green",
                  },
                ].map((r, i) => (
                  <div key={i} className="model-row">
                    <div className={`model-row-icon ${r.iconClass}`}>{r.icon}</div>
                    <div>
                      <div className="model-row-title">{r.title}</div>
                      <div className="model-row-desc">{r.desc}</div>
                    </div>
                    <div className={`model-row-pill ${r.pillClass}`}>{r.pill}</div>
                  </div>
                ))}

                <div style={{
                  background: "rgba(255,107,0,0.08)", border: "1px solid rgba(255,107,0,0.18)",
                  borderRadius: 12, padding: "12px 16px", marginTop: 12,
                  color: "rgba(255,255,255,0.55)", fontSize: 13, lineHeight: 1.55,
                  position: "relative", zIndex: 1
                }}>
                  💡 <strong style={{ color: "#FF8C00" }}>Pro Tip:</strong> Base shipping price carefully set karo — na itni kam ki loss ho, na itni zyada ki customers bounce karein.
                </div>
              </div>
            </div>

            {/* Points */}
            <div>
              <div className="tag">Shipping Model</div>
              <h2 className="h2 dark">
                Hybrid Model —<br />
                <span>Dono Ke Liye Fair</span>
              </h2>
              <p className="sub gray">
                Ye model isliye banaya gaya hai taaki customers ko affordable shipping mile
                aur sellers ka bhi ziada burden na ho. Sab ka faayda.
              </p>

              <div className="hybrid-points">
                {[
                  {
                    icon: "⚖️",
                    title: "Aap Control Mein Ho",
                    desc: "Base shipping price aap set karte ho apne product ke size, weight, aur zone ke hisaab se. Full flexibility.",
                  },
                  {
                    icon: "🔒",
                    title: "Same Product, Multiple Units",
                    desc: "Ek hi product ke multiple units order hone par shipping sirf ek baar charge hoti hai — customer aur aap dono ke liye faaydemand.",
                  },
                  {
                    icon: "📦",
                    title: "YourBaazar Packaging Compulsory",
                    desc: "Har parcel pe YourBaazar branded tape/packaging lagana zaroori hai. Isse brand trust build hota hai aur returns kam hote hain.",
                  },
                  {
                    icon: "🤝",
                    title: "Trusted Courier Partners",
                    desc: "Hum sirf verified aur reliable courier services use karte hain — taaki aapke customers baar baar orders den.",
                  },
                ].map((p, i) => (
                  <div key={i} className="hp-item">
                    <div className="hp-icon">{p.icon}</div>
                    <div>
                      <div className="hp-title">{p.title}</div>
                      <div className="hp-desc">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ PROCESS ══════ */}
      <section className="sec process-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag light">Order Se Delivery Tak</div>
            <h2 className="h2 white" style={{ marginBottom: 14 }}>
              5 Steps Mein Poora<br />
              <span>Delivery Process</span>
            </h2>
            <p className="sub muted" style={{ margin: "0 auto 56px" }}>
              Order aate hi kya karna hai — har step crystal clear hai.
              Koi confusion, koi delay, koi stress nahi.
            </p>
          </div>

          <div className="process-steps">
            <div className="process-connector" />
            {[
              { emoji: "📬", step: "Step 1", title: "Order Receive Karo", desc: "Dashboard pe notification aata hai. Order details — product, address, amount — sab clearly dikhta hai." },
              { emoji: "📦", step: "Step 2", title: "Pack Karo Securely", desc: "Product ko carefully pack karo. YourBaazar branded packaging/tape use karna compulsory hai." },
              { emoji: "🏷️", step: "Step 3", title: "Shipping Label Print Karo", desc: "Dashboard se shipping label download karo aur parcel pe clearly chipkao. Barcode scan-ready hoga." },
              { emoji: "🚚", step: "Step 4", title: "Courier Ko Hand Over Karo", desc: "Assigned courier partner aapke address se pickup karega — ya nearest drop point pe de sakte ho." },
              { emoji: "✅", step: "Step 5", title: "Delivery Confirm, Paisa Credit", desc: "Customer tak delivery confirmation ke baad earning aapke wallet mein credit ho jaati hai." },
            ].map((s, i) => (
              <div key={i} className="ps-card">
                <span className="ps-step-label">{s.step}</span>
                <div className="ps-num-wrap">
                  <span className="ps-emoji">{s.emoji}</span>
                </div>
                <div className="ps-title">{s.title}</div>
                <div className="ps-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ DELIVERY ZONES ══════ */}
      <section className="sec zones-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Delivery Zones</div>
            <h2 className="h2 dark">
              Kahan Kahan Pahunchta Hai<br />
              <span>Aapka Saman?</span>
            </h2>
            <p className="sub gray" style={{ margin: "0 auto 48px" }}>
              Zone ke hisaab se delivery speed aur rates alag hoti hain.
              Apna base shipping price set karte waqt yeh dhyan mein rakho.
            </p>
          </div>

          <div className="zones-visual">
            <div className="zones-header">
              <div>
                <div className="zones-header-title">📍 Pan India Delivery Zones</div>
                <div className="zones-header-sub">Saare zones mein delivery available hai</div>
              </div>
              <div className="zones-header-badge">🇮🇳 28+ States Covered</div>
            </div>

            <div style={{ overflowX: "auto" }}>
              <table className="zones-table">
                <thead>
                  <tr>
                    <th>Zone</th>
                    <th>States / Region</th>
                    <th>Delivery Speed</th>
                    <th>Typical Base Price</th>
                    <th>Coverage</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      badge: "z1", label: "Zone 1 — Local",
                      states: "Same city / district (Modinagar, NCR, nearby)",
                      speed: "Same Day – 1 Day",
                      price: "₹40–₹60",
                      coverage: "⚡ Fastest",
                    },
                    {
                      badge: "z2", label: "Zone 2 — Regional",
                      states: "UP, Delhi, Haryana, Uttarakhand, Rajasthan",
                      speed: "1–2 Days",
                      price: "₹60–₹90",
                      coverage: "🌟 Most Orders",
                    },
                    {
                      badge: "z3", label: "Zone 3 — National",
                      states: "Maharashtra, Gujarat, MP, Bihar, Punjab, HP & more",
                      speed: "2–4 Days",
                      price: "₹90–₹130",
                      coverage: "📦 High Volume",
                    },
                    {
                      badge: "z4", label: "Zone 4 — Extended",
                      states: "Kerala, TN, Karnataka, Bengal, NE States, J&K",
                      speed: "3–5 Days",
                      price: "₹130–₹180",
                      coverage: "🗺️ Full India",
                    },
                  ].map((z, i) => (
                    <tr key={i}>
                      <td><span className={`zone-badge ${z.badge}`}>{z.label}</span></td>
                      <td className="zone-states">{z.states}</td>
                      <td className="zone-speed">{z.speed}</td>
                      <td className="zone-price">{z.price}</td>
                      <td><span style={{ color: "#6B7280", fontSize: 13, fontWeight: 600 }}>{z.coverage}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p style={{ textAlign: "center", color: "#9CA3AF", fontSize: 13.5, marginTop: 20 }}>
            * Delivery times aur rates courier partner availability pe depend kar sakte hain. Remote areas mein zyada time lag sakta hai.
          </p>
        </div>
      </section>

      {/* ══════ SHIPPING CALCULATOR ══════ */}
      <section className="sec ship-calc-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Real Examples</div>
            <h2 className="h2 dark">
              Base Shipping Price Set Karna —<br />
              <span>Sahi Tarika Yahan Hai</span>
            </h2>
            <p className="sub gray" style={{ margin: "0 auto 44px" }}>
              Do examples — ek jahan aapne sahi price set ki, ek jahan loss ho sakta tha.
              Dekho difference.
            </p>
          </div>

          <div className="ship-calc-box">
            <div className="scc-header">
              <div className="scc-icon">📐</div>
              <div>
                <div className="scc-title">Base Price Calculator — Examples</div>
                <div className="scc-sub">Sahi base price = no surprise deductions</div>
              </div>
            </div>
            <div className="scc-body">
              <div className="scc-scenario">
                <div className="scc-title2">✅ Sahi Calculation — T-shirt Seller</div>
                <div className="scc-row">
                  <span className="scc-row-label">Product Price</span>
                  <span className="scc-row-val">₹450</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Actual Shipping (Zone 2)</span>
                  <span className="scc-row-val">₹75</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Base Price Set By Seller</span>
                  <span className="scc-row-val">₹80</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Customer Pay Karta Hai</span>
                  <span className="scc-row-val green">₹80</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Seller Ka Extra Burden</span>
                  <span className="scc-row-val green">₹0 ✅</span>
                </div>
                <div className="scc-total">
                  <span className="scc-total-label">🎉 Net Seller Earning</span>
                  <span className="scc-total-val green">₹450</span>
                </div>
              </div>

              <div className="scc-scenario">
                <div className="scc-title2">⚠️ Galat Calculation — Loss Ho Sakta Hai</div>
                <div className="scc-row">
                  <span className="scc-row-label">Product Price</span>
                  <span className="scc-row-val">₹450</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Actual Shipping (Zone 4)</span>
                  <span className="scc-row-val">₹160</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Base Price Set By Seller</span>
                  <span className="scc-row-val">₹60 (too low!)</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Customer Pay Karta Hai</span>
                  <span className="scc-row-val">₹60</span>
                </div>
                <div className="scc-row">
                  <span className="scc-row-label">Seller Ka Extra Burden</span>
                  <span className="scc-row-val red">−₹100 ⚠️</span>
                </div>
                <div className="scc-total">
                  <span className="scc-total-label">😬 Net Seller Earning</span>
                  <span className="scc-total-val" style={{ color: "#dc2626" }}>₹350 only</span>
                </div>
              </div>
            </div>
          </div>

          {/* Free shipping banner */}
          <div className="free-ship-banner">
            <div className="free-ship-icon">🎁</div>
            <div>
              <div className="free-ship-title">₹1,500+ Orders = Customer Ke Liye Free Shipping!</div>
              <div className="free-ship-desc">
                Agar order value ₹1,500 ya usse zyada hai, customer ko koi shipping charge nahi lagta.
                Is case mein poori shipping cost aapko uthani padegi — isliye high-value products pe pricing carefully karo.
              </div>
            </div>
            <div className="free-ship-badge">₹1,500+</div>
          </div>
        </div>
      </section>

      {/* ══════ PACKAGING RULES ══════ */}
      <section className="sec pack-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag light">Packaging Guidelines</div>
            <h2 className="h2 white">
              Packing Sahi Hogi Toh<br />
              <span>Returns Aur Damage Kam Hoga</span>
            </h2>
            <p className="sub muted" style={{ margin: "0 auto 52px" }}>
              Achi packaging = khush customer = 5-star review = aur zyada orders.
              Yeh rules follow karna compulsory bhi hai aur faaydemand bhi.
            </p>
          </div>
          <div className="pack-grid">
            {[
              {
                icon: "🏷️",
                title: "YourBaazar Branded Packaging",
                desc: "Har parcel pe YourBaazar ka branded tape ya packaging lagana compulsory hai. Isse platform ka brand image strong hota hai aur customer trust badhta hai.",
                rule: "⚠️ Mandatory Rule — bina branding ke dispatch mat karo.",
              },
              {
                icon: "🛡️",
                title: "Product Ko Securely Pack Karo",
                desc: "Fragile items ke liye bubble wrap ya foam use karo. Kapdon ke liye polybag. Electronics ke liye extra padding. Damage se better hai prevention.",
                rule: "💡 Damage hone par return aapke liye costly padta hai.",
              },
              {
                icon: "📝",
                title: "Shipping Label Clearly Chipkao",
                desc: "Label ekdum clearly readable hona chahiye — na dabbe ke fold pe, na torn jagah. Barcode scan hona zaroori hai courier ke liye.",
                rule: "✅ Barcode scan fail hone par delay ho sakta hai.",
              },
              {
                icon: "⚖️",
                title: "Accurate Weight Declare Karo",
                desc: "Product ka sahi weight aur dimensions declare karo. Galat details pe actual shipping cost zyada ho sakti hai — jo aapko pay karni padegi.",
                rule: "💡 Excess charges se bachne ka ek hi tarika — honesty.",
              },
              {
                icon: "📸",
                title: "Packed Parcel Ki Photo Lo",
                desc: "Dispatch se pehle packed parcel ki ek clear photo lena achi practice hai. Koi dispute aane par yeh proof kaam aati hai.",
                rule: "✅ Best practice — dashboard mein bhi upload kar sakte ho.",
              },
              {
                icon: "⏰",
                title: "Time Pe Dispatch Karo",
                desc: "Order aane ke 24–48 ghante mein dispatch karo. Late dispatch se customer satisfaction girta hai aur aapki seller rating pe impact padta hai.",
                rule: "⚠️ Consistent delays pe seller account review ho sakta hai.",
              },
            ].map((p, i) => (
              <div key={i} className="pack-card">
                <span className="pack-icon">{p.icon}</span>
                <div className="pack-title">{p.title}</div>
                <div className="pack-desc">{p.desc}</div>
                <div className="pack-rule"><span>→</span> {p.rule}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ TRACKING ══════ */}
      <section className="sec track-sec">
        <div className="wrap">
          <div className="track-grid">
            {/* Visual */}
            <div>
              <div className="track-ui">
                <div className="track-ui-bg" style={{ width: 280, height: 280, top: -80, right: -60 }} />
                <div className="track-ui-bg" style={{ width: 180, height: 180, bottom: -50, left: -40 }} />

                <div className="track-header">
                  <div className="track-header-icon">📍</div>
                  <div>
                    <div className="track-header-title">Live Order Tracking</div>
                    <div className="track-header-id">Order #YB-8847 | Delhi → Pune</div>
                  </div>
                </div>

                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 8, position: "relative", zIndex: 1 }}>
                  Delivery Progress
                </div>
                <div className="track-progress">
                  <div className="track-progress-fill" />
                </div>
                <div className="track-progress-label">
                  <span>Order Placed</span>
                  <span style={{ color: "#FF8C00", fontWeight: 700 }}>Out for Delivery ←</span>
                  <span>Delivered</span>
                </div>

                <div className="track-steps" style={{ marginTop: 20 }}>
                  {[
                    { icon: "✅", type: "done", title: "Order Confirmed", time: "Mon, 11:30 AM", badge: "Done", badgeClass: "done" },
                    { icon: "✅", type: "done", title: "Seller Ne Pack Kiya", time: "Mon, 2:00 PM", badge: "Done", badgeClass: "done" },
                    { icon: "✅", type: "done", title: "Courier Pickup", time: "Tue, 9:15 AM", badge: "Done", badgeClass: "done" },
                    { icon: "🚚", type: "active", title: "Out for Delivery", time: "Aaj — ETA 6 PM", badge: "Live", badgeClass: "active" },
                    { icon: "🏠", type: "pending", title: "Delivered", time: "Expected aaj", badge: "", badgeClass: "" },
                  ].map((s, i) => (
                    <div key={i} className="track-step">
                      <div className={`track-step-dot ${s.type}`}>{s.icon}</div>
                      <div>
                        <div className={`track-step-title ${s.type === "pending" ? "pending" : ""}`}>{s.title}</div>
                        <div className="track-step-time">{s.time}</div>
                      </div>
                      {s.badge && (
                        <div className={`track-step-badge ${s.badgeClass}`}>{s.badge}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <div className="tag">Real-time Tracking</div>
              <h2 className="h2 dark">
                Aap Bhi Track Karo,<br />
                <span>Customer Bhi Happy Rahe</span>
              </h2>
              <p className="sub gray">
                YourBaazar dashboard pe aap apne saare orders ki live delivery status dekh sakte ho.
                Koi anxiety nahi, koi unknown nahi.
              </p>
              <div className="track-features">
                {[
                  {
                    icon: "📡",
                    title: "Live Status Dashboard",
                    desc: "Har order ka real-time status — Placed, Packed, In Transit, Out for Delivery, Delivered — sab clearly dikhta hai.",
                  },
                  {
                    icon: "🔔",
                    title: "Automatic Customer Notifications",
                    desc: "Customer ko automatically SMS/notification milta hai jab order ship ho, out for delivery ho, aur deliver ho.",
                  },
                  {
                    icon: "⚠️",
                    title: "Delay Alerts",
                    desc: "Agar courier ki taraf se koi delay ho toh aapko aur customer dono ko alert milta hai. Transparency at every step.",
                  },
                  {
                    icon: "📞",
                    title: "Seller Support for Stuck Orders",
                    desc: "Koi order stuck ho ya courier issue aaye, YourBaazar seller support team se seedha contact karo — quick resolution.",
                  },
                ].map((f, i) => (
                  <div key={i} className="tf-item">
                    <div className="tf-icon">{f.icon}</div>
                    <div>
                      <div className="tf-title">{f.title}</div>
                      <div className="tf-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ DO's & DON'Ts ══════ */}
      <section className="sec rules-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Seller Guidelines</div>
            <h2 className="h2 dark">
              Kya Karo, Kya Mat Karo —<br />
              <span>Crystal Clear Rules</span>
            </h2>
            <p className="sub gray" style={{ margin: "0 auto 48px" }}>
              Yeh simple do's & don'ts follow karo aur kabhi koi delivery issue nahi aayega.
            </p>
          </div>

          <div className="rules-grid">
            <div className="rules-box do">
              <div className="rules-box-title do">✅ Kya Karo</div>
              {[
                "YourBaazar branded packaging/tape hamesha use karo",
                "Shipping label clearly aur seedha chipkao",
                "Accurate weight aur dimensions declare karo",
                "Order aane ke 24–48 ghante mein dispatch karo",
                "Packed parcel ki photo evidence ke liye rakho",
                "Fragile items ke liye extra bubble wrap use karo",
                "Courier pickup ke liye ready rehna weekdays",
                "Dashboard pe order status regularly check karo",
              ].map((r, i) => (
                <div key={i} className="rule-item do">
                  <span className="rule-icon">✅</span> {r}
                </div>
              ))}
            </div>

            <div className="rules-box dont">
              <div className="rules-box-title dont">❌ Kya Mat Karo</div>
              {[
                "Bina YourBaazar branding ke parcel dispatch mat karo",
                "Wrong weight ya dimensions kabhi mat declare karo",
                "Duplicate ya counterfeit products bilkul mat becho",
                "Order bina reason delay mat karo — rating giregi",
                "Customer address incomplete ya wrong likho mat",
                "Ek order ko baar baar cancel mat karo — penalty lagti hai",
                "Damaged ya expired products kabhi mat bhejna",
                "Return ko without valid reason refuse mat karo",
              ].map((r, i) => (
                <div key={i} className="rule-item dont">
                  <span className="rule-icon">❌</span> {r}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ CTA ══════ */}
      <section className="cta-sec">
        <div className="cta-orb" style={{ width: 500, height: 500, top: -150, right: -100 }} />
        <div className="cta-orb" style={{ width: 300, height: 300, bottom: -100, left: -50 }} />

        <h2 className="cta-h2">
          Sell Karo, Ship Karo —<br />
          Poore India Mein! 🚚
        </h2>
        <p className="cta-p">
          28+ states, 19,000+ pin codes — aapka saman kahan bhi pahunch sakta hai.
          Aaj register karo aur selling start karo.
        </p>
        <div className="cta-btns">
          <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="btn-white">
            🚀 Seller Bano — Bilkul Free
          </Link>
          <Link href="/payments" className="btn-ghost">
            Payment Details Dekho →
          </Link>
        </div>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13.5, marginTop: 20, position: "relative", zIndex: 1 }}>
          📞 +91-9758464721 &nbsp;|&nbsp; ✉️ sellersupport@yourbaazarseller.com
        </p>
      </section>
    </main>
  );
}
