import Link from "next/link";

export const metadata = {
  title: "Seller Payment & Weekly Settlement | YourBaazar",
  description:
    "YourBaazar ka transparent payment system — Friday cutoff, Monday direct bank transfer. Weekly settlements, secure wallet, zero hidden fees. Seller ki kamai time pe milti hai.",
  keywords: [
    "yourbaazar seller payment", "ecommerce seller weekly settlement india",
    "seller payment system india", "weekly seller payout india",
    "seller bank transfer monday india", "no hidden fees seller platform india",
    "transparent payment ecommerce india", "yourbaazar wallet settlement",
    "online marketplace payment india", "seller payment gateway india",
    "yourbaazar friday cutoff payment", "ecommerce weekly payout india",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/payments/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/payments/",
    siteName: "YourBaazar",
    title: "Seller Payments & Weekly Settlement | YourBaazar",
    description: "Friday cutoff → Monday bank transfer. Zero hidden fees, full transparency. Apni kamai time pe pao!",
    images: [{ url: "https://yourbaazar.com/og-payments.jpg", width: 1200, height: 630, alt: "YourBaazar Seller Payment System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seller Payments & Weekly Settlement | YourBaazar",
    description: "Friday cutoff → Monday bank transfer. Zero hidden fees.",
    images: ["https://yourbaazar.com/og-payments.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

function PaymentsJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/payments/#webpage",
        url: "https://yourbaazar.com/seller/payments/",
        name: "Seller Payment & Weekly Settlement | YourBaazar",
        description: "Weekly settlement — Friday cutoff, Monday bank transfer, zero hidden fees.",
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Payments", item: "https://yourbaazar.com/seller/payments/" },
          ],
        },
      },
      {
        "@type": "HowTo",
        name: "YourBaazar pe Seller Payment Kaise Milti Hai",
        description: "Step-by-step weekly payment settlement process.",
        step: [
          { "@type": "HowToStep", position: 1, name: "Orders Deliver Karo", text: "Monday se Friday tak orders receive karo aur customers tak deliver karo." },
          { "@type": "HowToStep", position: 2, name: "Friday Cutoff", text: "Friday raat tak successfully delivered orders settlement mein count hote hain." },
          { "@type": "HowToStep", position: 3, name: "Settlement Processing", text: "Saturday-Sunday ko YourBaazar finance team saare orders calculate karti hai." },
          { "@type": "HowToStep", position: 4, name: "Monday Bank Transfer", text: "Monday ko seedha bank account mein NEFT/IMPS se payment transfer hoti hai." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "YourBaazar sellers ko payment kab milti hai?", acceptedAnswer: { "@type": "Answer", text: "Weekly settlement hai. Friday raat tak ke delivered orders ka payment Monday ko seedha seller ke bank account mein NEFT/IMPS se transfer hota hai." } },
          { "@type": "Question", name: "YourBaazar pe koi hidden payment charges hain kya?", acceptedAnswer: { "@type": "Answer", text: "Koi hidden charges nahi hain. Sirf standard payment gateway charges (~2%) aur applicable shipping difference deduct hoti hai — sab kuch wallet history mein clearly dikhta hai." } },
          { "@type": "Question", name: "YourBaazar pe payment methods kaunse accept hote hain?", acceptedAnswer: { "@type": "Answer", text: "UPI (GPay, PhonePe, Paytm), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking aur Cash on Delivery support karta hai." } },
          { "@type": "Question", name: "Agar bank details galat ho toh kya hoga?", acceptedAnswer: { "@type": "Answer", text: "Galat bank details ki wajah se payment fail hoti hai. Reprocessing charges lag sakte hain. Dashboard mein anytime update kar sakte ho." } },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Payments() {
  return (
    <main style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0D0D0D", overflowX: "hidden" }}>
      <PaymentsJsonLd />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        :root {
          --orange: #FF6B00;
          --orange-light: #FF8C00;
          --dark: #0D0D0D;
          --warm-white: #FFFBF7;
        }

        /* ─── HERO ─── */
        .pay-hero {
          background: linear-gradient(160deg, #0D0D0D 0%, #1a0800 60%, #0D0D0D 100%);
          padding: 90px 24px 80px;
          position: relative;
          overflow: hidden;
          text-align: center;
        }
        .pay-hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(255,107,0,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,107,0,0.06) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
        }
        .pay-hero-glow {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(ellipse, rgba(255,107,0,0.20) 0%, transparent 65%);
        }
        .pay-hero-inner {
          position: relative; z-index: 10;
          max-width: 820px; margin: 0 auto;
        }
        .page-label {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,107,0,0.12);
          border: 1px solid rgba(255,107,0,0.25);
          color: #FF8C00; font-size: 13px; font-weight: 700;
          padding: 7px 18px; border-radius: 99px;
          letter-spacing: 1px; text-transform: uppercase;
          margin-bottom: 22px;
          animation: fadeInUp 0.5s ease both;
        }
        .page-h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 5.5vw, 64px);
          font-weight: 900; line-height: 1.06;
          letter-spacing: -1.5px; color: white;
          margin-bottom: 20px;
          animation: fadeInUp 0.5s ease 0.1s both;
        }
        .page-h1 span {
          background: linear-gradient(90deg, #FF6B00, #FFB347);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .page-sub {
          color: rgba(255,255,255,0.62); font-size: 18px;
          line-height: 1.72; max-width: 600px; margin: 0 auto 44px;
          animation: fadeInUp 0.5s ease 0.2s both;
        }

        /* Hero stat pills */
        .hero-pills {
          display: flex; gap: 12px; justify-content: center;
          flex-wrap: wrap; animation: fadeInUp 0.5s ease 0.3s both;
        }
        .hero-pill {
          display: flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; padding: 12px 20px;
          color: white; font-size: 15px; font-weight: 600;
          backdrop-filter: blur(8px);
          transition: all 0.3s;
        }
        .hero-pill:hover {
          background: rgba(255,107,0,0.12);
          border-color: rgba(255,107,0,0.3);
        }
        .hero-pill-icon {
          font-size: 22px;
        }
        .hero-pill-num {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 800; color: #FF8C00;
        }
        .hero-pill-label { color: rgba(255,255,255,0.6); font-size: 13px; font-weight: 500; }

        /* ─── SECTION COMMONS ─── */
        .section { padding: 88px 24px; }
        .section-inner { max-width: 1100px; margin: 0 auto; }
        .section-tag {
          display: inline-block;
          background: rgba(255,107,0,0.10);
          border: 1px solid rgba(255,107,0,0.18);
          color: var(--orange); font-size: 12px; font-weight: 700;
          padding: 5px 14px; border-radius: 99px;
          letter-spacing: 1.2px; text-transform: uppercase; margin-bottom: 14px;
        }
        .section-h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(28px, 3.5vw, 46px);
          font-weight: 800; line-height: 1.1;
          letter-spacing: -1px; margin-bottom: 14px;
        }
        .section-h2.dark { color: #0D0D0D; }
        .section-h2.white { color: white; }
        .section-h2 span { color: var(--orange); }
        .section-desc {
          font-size: 16.5px; line-height: 1.72; max-width: 560px; margin-bottom: 52px;
        }
        .section-desc.gray { color: #6B7280; }
        .section-desc.light { color: rgba(255,255,255,0.58); }

        /* ─── TIMELINE ─── */
        .timeline-section {
          background: var(--warm-white);
        }
        .timeline {
          position: relative; max-width: 780px; margin: 0 auto;
        }
        .timeline::before {
          content: '';
          position: absolute; left: 36px; top: 0; bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, #FF6B00 0%, #FFB347 50%, rgba(255,107,0,0.2) 100%);
        }
        @media (max-width: 600px) {
          .timeline::before { left: 24px; }
        }
        .timeline-item {
          display: flex; gap: 32px; align-items: flex-start;
          margin-bottom: 36px; position: relative;
          animation: fadeInUp 0.5s ease both;
        }
        .timeline-item:last-child { margin-bottom: 0; }
        .timeline-dot {
          width: 72px; height: 72px; flex-shrink: 0;
          border-radius: 20px;
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          display: flex; align-items: center; justify-content: center;
          font-size: 28px;
          box-shadow: 0 8px 28px rgba(255,107,0,0.35);
          position: relative; z-index: 1;
        }
        @media (max-width: 600px) {
          .timeline-dot { width: 50px; height: 50px; font-size: 20px; border-radius: 14px; }
          .timeline-item { gap: 20px; }
        }
        .timeline-content {
          background: white;
          border: 1.5px solid #F0EDE8;
          border-radius: 20px; padding: 28px 28px;
          flex: 1;
          transition: all 0.3s;
        }
        .timeline-content:hover {
          border-color: rgba(255,107,0,0.25);
          box-shadow: 0 10px 36px rgba(255,107,0,0.09);
          transform: translateX(4px);
        }
        .timeline-day {
          font-size: 11.5px; font-weight: 700;
          color: var(--orange);
          letter-spacing: 1.5px; text-transform: uppercase;
          background: rgba(255,107,0,0.08);
          padding: 3px 10px; border-radius: 99px;
          display: inline-block; margin-bottom: 10px;
        }
        .timeline-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 700;
          color: #0D0D0D; margin-bottom: 8px;
        }
        .timeline-desc {
          color: #6B7280; font-size: 14.5px; line-height: 1.68;
        }
        .timeline-highlight {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(34,197,94,0.1); color: #16a34a;
          font-size: 13px; font-weight: 700;
          padding: 5px 12px; border-radius: 99px;
          border: 1px solid rgba(34,197,94,0.2);
          margin-top: 12px;
        }

        /* ─── FEE BREAKDOWN ─── */
        .fees-section {
          background: #0D0D0D;
        }
        .fees-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;
        }
        @media (max-width: 768px) { .fees-grid { grid-template-columns: 1fr; } }
        .fee-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 22px; padding: 32px 26px;
          transition: all 0.3s;
        }
        .fee-card:hover {
          background: rgba(255,107,0,0.05);
          border-color: rgba(255,107,0,0.22);
          transform: translateY(-5px);
        }
        .fee-icon { font-size: 38px; display: block; margin-bottom: 16px; }
        .fee-title {
          font-family: 'Syne', sans-serif;
          font-size: 20px; font-weight: 700; color: white; margin-bottom: 8px;
        }
        .fee-amount {
          font-family: 'Syne', sans-serif;
          font-size: 36px; font-weight: 900; color: #FF8C00;
          line-height: 1; margin-bottom: 12px;
        }
        .fee-amount.green { color: #4ade80; }
        .fee-desc { color: rgba(255,255,255,0.52); font-size: 14px; line-height: 1.65; }
        .fee-note {
          display: flex; gap: 6px; align-items: flex-start;
          background: rgba(255,255,255,0.04);
          border-radius: 10px; padding: 10px 12px;
          margin-top: 16px;
          color: rgba(255,255,255,0.5); font-size: 12.5px; line-height: 1.5;
        }
        .fee-note-icon { color: #FF6B00; flex-shrink: 0; margin-top: 1px; }

        /* ─── CALCULATOR ─── */
        .calc-section {
          background: var(--warm-white);
        }
        .calc-box {
          background: white;
          border: 2px solid #F0EDE8;
          border-radius: 28px;
          overflow: hidden;
          max-width: 900px; margin: 0 auto;
          box-shadow: 0 20px 60px rgba(0,0,0,0.06);
        }
        .calc-header {
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          padding: 28px 36px;
          display: flex; align-items: center; gap: 16px;
        }
        .calc-header-icon {
          width: 52px; height: 52px; border-radius: 14px;
          background: rgba(255,255,255,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 26px;
        }
        .calc-header-title {
          font-family: 'Syne', sans-serif;
          font-size: 24px; font-weight: 800; color: white;
        }
        .calc-header-sub { color: rgba(255,255,255,0.78); font-size: 14px; margin-top: 2px; }
        .calc-body {
          padding: 36px;
          display: grid; grid-template-columns: 1fr 1fr; gap: 32px;
        }
        @media (max-width: 700px) {
          .calc-body { grid-template-columns: 1fr; }
          .calc-header { padding: 22px 24px; }
          .calc-body { padding: 24px; }
        }
        .calc-scenario {
          background: #FFFBF7; border: 1.5px solid #F0EDE8;
          border-radius: 18px; padding: 24px;
        }
        .calc-scenario-title {
          font-family: 'Syne', sans-serif;
          font-size: 16px; font-weight: 700; color: #0D0D0D;
          margin-bottom: 18px;
          display: flex; align-items: center; gap: 8px;
        }
        .calc-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 10px 0;
          border-bottom: 1px dashed #F0EDE8;
          font-size: 14px;
        }
        .calc-row:last-of-type { border-bottom: none; }
        .calc-row-label { color: #6B7280; font-weight: 500; }
        .calc-row-val { font-weight: 700; color: #0D0D0D; }
        .calc-row-val.green { color: #16a34a; }
        .calc-row-val.red { color: #dc2626; }
        .calc-row-val.orange { color: var(--orange); }
        .calc-total {
          display: flex; justify-content: space-between; align-items: center;
          background: linear-gradient(135deg, rgba(255,107,0,0.08), rgba(255,140,0,0.05));
          border: 1.5px solid rgba(255,107,0,0.2);
          border-radius: 12px; padding: 14px 16px;
          margin-top: 14px;
        }
        .calc-total-label {
          font-family: 'Syne', sans-serif;
          font-size: 15px; font-weight: 800; color: #0D0D0D;
        }
        .calc-total-val {
          font-family: 'Syne', sans-serif;
          font-size: 26px; font-weight: 900; color: var(--orange);
        }

        /* ─── WALLET ─── */
        .wallet-section { background: white; }
        .wallet-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
          align-items: center;
        }
        @media (max-width: 768px) { .wallet-grid { grid-template-columns: 1fr; } }
        .wallet-card {
          background: linear-gradient(145deg, #1a0800, #0D0D0D);
          border-radius: 28px; padding: 36px;
          box-shadow: 0 30px 70px rgba(0,0,0,0.2);
          position: relative; overflow: hidden;
        }
        .wallet-bg-circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,107,0,0.08);
        }
        .wallet-chip {
          width: 52px; height: 40px;
          background: linear-gradient(135deg, #FFD700, #FFA500);
          border-radius: 8px; margin-bottom: 28px;
          position: relative; z-index: 1;
          box-shadow: 0 4px 12px rgba(255,165,0,0.3);
        }
        .wallet-name {
          color: rgba(255,255,255,0.6); font-size: 13px; font-weight: 600;
          letter-spacing: 1px; text-transform: uppercase; margin-bottom: 4px;
          position: relative; z-index: 1;
        }
        .wallet-balance {
          font-family: 'Syne', sans-serif;
          font-size: 40px; font-weight: 900; color: white;
          position: relative; z-index: 1; margin-bottom: 28px;
        }
        .wallet-balance span { color: #FF8C00; }
        .wallet-row {
          display: flex; justify-content: space-between; align-items: center;
          position: relative; z-index: 1;
        }
        .wallet-label { color: rgba(255,255,255,0.45); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; }
        .wallet-val { color: white; font-weight: 700; font-size: 15px; }
        .wallet-divider { height: 1px; background: rgba(255,255,255,0.08); margin: 16px 0; position: relative; z-index: 1; }
        .wallet-transactions { margin-top: 8px; }
        .wallet-tx {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .wallet-tx:last-child { border-bottom: none; }
        .wallet-tx-icon {
          width: 38px; height: 38px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 17px; flex-shrink: 0;
        }
        .wallet-tx-icon.credit { background: rgba(34,197,94,0.15); }
        .wallet-tx-icon.debit { background: rgba(239,68,68,0.1); }
        .wallet-tx-title { color: rgba(255,255,255,0.78); font-size: 13.5px; font-weight: 600; }
        .wallet-tx-sub { color: rgba(255,255,255,0.35); font-size: 12px; }
        .wallet-tx-amt { margin-left: auto; font-weight: 700; font-size: 15px; }
        .wallet-tx-amt.credit { color: #4ade80; }
        .wallet-tx-amt.debit { color: #f87171; }

        .wallet-features { }
        .wallet-feat-item {
          display: flex; gap: 16px; align-items: flex-start;
          padding: 20px 0;
          border-bottom: 1px solid #F5F2EE;
        }
        .wallet-feat-item:last-child { border-bottom: none; }
        .wallet-feat-icon {
          width: 48px; height: 48px; border-radius: 14px;
          background: linear-gradient(135deg, #FFF2E8, #FFE0CC);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; flex-shrink: 0;
          transition: all 0.3s;
        }
        .wallet-feat-item:hover .wallet-feat-icon {
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
        }
        .wallet-feat-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px; font-weight: 700; color: #0D0D0D; margin-bottom: 5px;
        }
        .wallet-feat-desc { color: #6B7280; font-size: 14px; line-height: 1.6; }

        /* ─── PAYMENT METHODS ─── */
        .methods-section { background: var(--warm-white); }
        .methods-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
        }
        @media (max-width: 900px) { .methods-grid { grid-template-columns: repeat(2, 1fr); } }
        .method-card {
          background: white; border: 1.5px solid #F0EDE8;
          border-radius: 20px; padding: 28px 20px;
          text-align: center;
          transition: all 0.3s;
        }
        .method-card:hover {
          border-color: var(--orange);
          transform: translateY(-5px);
          box-shadow: 0 14px 36px rgba(255,107,0,0.1);
        }
        .method-icon { font-size: 42px; display: block; margin-bottom: 14px; }
        .method-name {
          font-family: 'Syne', sans-serif;
          font-size: 17px; font-weight: 700; color: #0D0D0D; margin-bottom: 6px;
        }
        .method-desc { color: #9CA3AF; font-size: 13px; line-height: 1.55; }
        .method-badge {
          display: inline-block; margin-top: 12px;
          font-size: 11.5px; font-weight: 700;
          padding: 4px 10px; border-radius: 99px;
        }
        .method-badge.active { background: rgba(34,197,94,0.1); color: #16a34a; border: 1px solid rgba(34,197,94,0.2); }
        .method-badge.popular { background: rgba(255,107,0,0.1); color: var(--orange); border: 1px solid rgba(255,107,0,0.2); }

        /* ─── RULES ─── */
        .rules-section { background: #0D0D0D; }
        .rules-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;
        }
        @media (max-width: 768px) { .rules-grid { grid-template-columns: 1fr; } }
        .rule-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 22px; padding: 32px 28px;
          transition: all 0.3s;
        }
        .rule-card:hover {
          background: rgba(255,107,0,0.04);
          border-color: rgba(255,107,0,0.18);
        }
        .rule-header {
          display: flex; align-items: center; gap: 14px; margin-bottom: 20px;
        }
        .rule-num {
          width: 46px; height: 46px; border-radius: 13px;
          background: linear-gradient(135deg, #FF6B00, #FF8C00);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: white;
          flex-shrink: 0; box-shadow: 0 6px 18px rgba(255,107,0,0.35);
        }
        .rule-title {
          font-family: 'Syne', sans-serif;
          font-size: 19px; font-weight: 700; color: white;
        }
        .rule-points { list-style: none; padding: 0; margin: 0; }
        .rule-points li {
          color: rgba(255,255,255,0.58); font-size: 14px;
          line-height: 1.65; padding: 8px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex; gap: 10px; align-items: flex-start;
        }
        .rule-points li:last-child { border-bottom: none; }
        .rule-points li::before {
          content: '✦'; color: #FF6B00; font-size: 10px;
          flex-shrink: 0; margin-top: 4px;
        }

        /* ─── CTA ─── */
        .pay-cta {
          padding: 96px 24px;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FF6B00 100%);
          background-size: 200% 200%;
          animation: grad-shift 5s ease infinite;
          text-align: center; position: relative; overflow: hidden;
        }
        @keyframes grad-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .pay-cta-bg {
          position: absolute; border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .pay-cta h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(30px, 4.5vw, 52px);
          font-weight: 900; color: white;
          letter-spacing: -1px; margin-bottom: 14px;
          position: relative; z-index: 1;
        }
        .pay-cta p {
          color: rgba(255,255,255,0.82); font-size: 18px;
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
        .btn-white:hover { transform: translateY(-3px); box-shadow: 0 14px 36px rgba(0,0,0,0.2); }
        .btn-ghost-white {
          padding: 15px 28px; border-radius: 14px;
          border: 2px solid rgba(255,255,255,0.45);
          color: white; font-weight: 700; font-size: 16px;
          text-decoration: none; transition: all 0.3s;
        }
        .btn-ghost-white:hover { background: rgba(255,255,255,0.12); border-color: white; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ══════ HERO ══════ */}
      <section className="pay-hero">
        <div className="pay-hero-grid" />
        <div className="pay-hero-glow" style={{ width: 700, height: 700, top: -300, left: "50%", transform: "translateX(-50%)" }} />

        <div className="pay-hero-inner">
          <div className="page-label">💰 Payment System</div>
          <h1 className="page-h1">
            Aapki Kamai,<br />
            <span>Time Pe. Har Baar.</span>
          </h1>
          <p className="page-sub">
            YourBaazar ka payment system India ke sellers ke liye design kiya gaya hai —
            zero confusion, zero delay, aur poora transparency. Sell karo, settle karo.
          </p>

          <div className="hero-pills">
            {[
              { icon: "🗓️", num: "Weekly", label: "Settlement Cycle" },
              { icon: "🏦", num: "Monday", label: "Bank Transfer" },
              { icon: "🔒", num: "100%", label: "Secure Payments" },
              { icon: "₹", num: "₹0", label: "Hidden Charges" },
            ].map((p, i) => (
              <div key={i} className="hero-pill">
                <span className="hero-pill-icon">{p.icon}</span>
                <div>
                  <div className="hero-pill-num">{p.num}</div>
                  <div className="hero-pill-label">{p.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ TIMELINE ══════ */}
      <section className="section timeline-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-tag">Step-by-Step Process</div>
            <h2 className="section-h2 dark">
              Paise Kab Aur Kaise Milenge —<br />
              <span>Poora Schedule Yahan Hai</span>
            </h2>
            <p className="section-desc gray" style={{ maxWidth: 540, margin: "0 auto 56px" }}>
              Har step clearly defined hai. Koi confusion nahi, koi surprise nahi.
              Yeh raha aapka weekly payment ka exact calendar.
            </p>
          </div>

          <div className="timeline">
            {[
              {
                emoji: "📦",
                day: "Mon – Fri",
                title: "Orders Aao, Deliver Karo",
                desc: "Aap orders receive karte ho, pack karte ho, aur dispatch karte ho. Customer delivery confirm hoti hai. Yeh sab orders aapke dashboard mein track hote rehte hain real-time.",
                highlight: "✅ Orders automatically track hote hain",
              },
              {
                emoji: "🔒",
                day: "Friday Night",
                title: "Settlement Cutoff Time",
                desc: "Jo orders Friday raat tak successfully delivered aur customer-accepted ho jaate hain, woh is week ke settlement mein count hote hain. Baaki orders agla cycle.",
                highlight: "⏰ Friday 11:59 PM cutoff",
              },
              {
                emoji: "⚙️",
                day: "Saturday & Sunday",
                title: "YourBaazar Settlement Processing",
                desc: "Humari finance team aapke saare eligible orders ka hisaab karta hai — gross amount, shipping charges, payment gateway fees, returns adjustments — sab calculate hota hai.",
                highlight: "🧾 Detailed breakdown wallet mein",
              },
              {
                emoji: "🏦",
                day: "Monday Morning",
                title: "Direct Bank Transfer — Done!",
                desc: "Monday ko aapke registered bank account mein NEFT/IMPS ke through payment aa jaati hai. SMS aur dashboard notification bhi milta hai. Paise aapke — done.",
                highlight: "💰 Seedha bank account mein",
              },
            ].map((item, i) => (
              <div key={i} className="timeline-item" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="timeline-dot">{item.emoji}</div>
                <div className="timeline-content">
                  <span className="timeline-day">{item.day}</span>
                  <div className="timeline-title">{item.title}</div>
                  <div className="timeline-desc">{item.desc}</div>
                  <div className="timeline-highlight">{item.highlight}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ FEES BREAKDOWN ══════ */}
      <section className="section fees-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-tag" style={{ background: "rgba(255,107,0,0.12)", color: "#FF8C00" }}>
              Kaun Kaun Se Charges Hain?
            </div>
            <h2 className="section-h2 white">
              Har Charge Ekdam<br />
              <span>Transparent Hai</span>
            </h2>
            <p className="section-desc light" style={{ maxWidth: 520, margin: "0 auto 52px" }}>
              Aapki kamai mein se exactly kya kya deduct hota hai — yahan detail mein samjhate hain.
              Koi hidden charge nahi, koi surprise nahi.
            </p>
          </div>
          <div className="fees-grid">
            {[
              {
                icon: "🎉",
                title: "Registration Fee",
                amount: "₹0",
                amountClass: "green",
                desc: "YourBaazar pe seller banne ke liye ek bhi rupaya nahi dena. Account banao, products upload karo — bilkul free.",
                note: "💡 Lifetime free — kabhi bhi koi joining fee nahi lagegi.",
              },
              {
                icon: "🏦",
                title: "Payment Gateway Charges",
                amount: "Minimal",
                amountClass: "",
                desc: "Online transactions pe bank/payment gateway ka standard charge lagta hai. Yeh automatically settlement se pehle deduct hota hai aur wallet history mein clearly dikhta hai.",
                note: "💡 Exact % aapke payment method pe depend karta hai — standard industry rates.",
              },
              {
                icon: "🚚",
                title: "Shipping Charges",
                amount: "Hybrid",
                amountClass: "",
                desc: "Aap ek base shipping price set karte ho. Customer woh pay karta hai. Agar actual shipping usse zyada hai toh difference aapko dena hoga. ₹1,500+ orders pe puri shipping seller ki.",
                note: "💡 Base price carefully set karo taaki aap comfortable raho.",
              },
            ].map((f, i) => (
              <div key={i} className="fee-card">
                <span className="fee-icon">{f.icon}</span>
                <div className="fee-title">{f.title}</div>
                <div className={`fee-amount ${f.amountClass}`}>{f.amount}</div>
                <div className="fee-desc">{f.desc}</div>
                <div className="fee-note">
                  <span className="fee-note-icon">→</span>
                  <span>{f.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ EARNINGS CALCULATOR ══════ */}
      <section className="section calc-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-tag">Real Examples</div>
            <h2 className="section-h2 dark">
              Exactly Kitna Milega —<br />
              <span>Apni Aankhon Se Dekho</span>
            </h2>
            <p className="section-desc gray" style={{ maxWidth: 520, margin: "0 auto 48px" }}>
              Do real-world examples — ek chhota seller, ek growing seller. Dekho numbers khud bolte hain.
            </p>
          </div>

          <div className="calc-box">
            <div className="calc-header">
              <div className="calc-header-icon">🧮</div>
              <div>
                <div className="calc-header-title">Earnings Calculator — Real Examples</div>
                <div className="calc-header-sub">Actual numbers, actual scenarios — no gimmicks</div>
              </div>
            </div>
            <div className="calc-body">
              {/* Scenario 1 */}
              <div className="calc-scenario">
                <div className="calc-scenario-title">
                  🏪 Scenario A — Small Seller
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Total Orders (week)</span>
                  <span className="calc-row-val">25 orders</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Avg Order Value</span>
                  <span className="calc-row-val">₹600</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Gross Revenue</span>
                  <span className="calc-row-val">₹15,000</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Shipping Cost (avg)</span>
                  <span className="calc-row-val red">−₹1,250</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Gateway Charges (~2%)</span>
                  <span className="calc-row-val red">−₹275</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Returns (1 order)</span>
                  <span className="calc-row-val red">−₹600</span>
                </div>
                <div className="calc-total">
                  <span className="calc-total-label">💰 Net Settlement</span>
                  <span className="calc-total-val">₹12,875</span>
                </div>
              </div>

              {/* Scenario 2 */}
              <div className="calc-scenario">
                <div className="calc-scenario-title">
                  🚀 Scenario B — Growing Seller
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Total Orders (week)</span>
                  <span className="calc-row-val">90 orders</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Avg Order Value</span>
                  <span className="calc-row-val">₹850</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Gross Revenue</span>
                  <span className="calc-row-val">₹76,500</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Shipping Cost (avg)</span>
                  <span className="calc-row-val red">−₹4,200</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Gateway Charges (~2%)</span>
                  <span className="calc-row-val red">−₹1,440</span>
                </div>
                <div className="calc-row">
                  <span className="calc-row-label">Returns (3 orders)</span>
                  <span className="calc-row-val red">−₹2,550</span>
                </div>
                <div className="calc-total">
                  <span className="calc-total-label">💰 Net Settlement</span>
                  <span className="calc-total-val">₹68,310</span>
                </div>
              </div>
            </div>
          </div>

          <p style={{ textAlign: "center", color: "#9CA3AF", fontSize: 13.5, marginTop: 20 }}>
            * Ye estimated calculations hain. Actual amount aapke products, shipping zone, aur returns pe depend karega.
          </p>
        </div>
      </section>

      {/* ══════ WALLET ══════ */}
      <section className="section wallet-section">
        <div className="section-inner">
          <div className="wallet-grid">
            {/* Left — Visual Wallet Card */}
            <div>
              <div className="wallet-card">
                <div className="wallet-bg-circle" style={{ width: 300, height: 300, top: -80, right: -60 }} />
                <div className="wallet-bg-circle" style={{ width: 200, height: 200, bottom: -50, left: -40 }} />
                <div className="wallet-chip" />
                <div className="wallet-name">YourBaazar Seller Wallet</div>
                <div className="wallet-balance">₹<span>24,890</span></div>
                <div className="wallet-divider" />
                <div className="wallet-row">
                  <div>
                    <div className="wallet-label">Seller Name</div>
                    <div className="wallet-val">Ravi Sharma</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="wallet-label">Next Payout</div>
                    <div className="wallet-val" style={{ color: "#FF8C00" }}>Monday</div>
                  </div>
                </div>
                <div className="wallet-divider" />
                <div className="wallet-transactions">
                  {[
                    { icon: "💰", type: "credit", title: "Weekly Settlement", sub: "Mon, 17 Mar 2026", amt: "+₹18,400" },
                    { icon: "📦", type: "credit", title: "Order #YB-4821 Delivered", sub: "Fri, 14 Mar 2026", amt: "+₹840" },
                    { icon: "🔄", type: "debit", title: "Return Refund Adjusted", sub: "Thu, 13 Mar 2026", amt: "−₹650" },
                    { icon: "💳", type: "debit", title: "Gateway Charges", sub: "Settlement deduction", amt: "−₹320" },
                  ].map((tx, i) => (
                    <div key={i} className="wallet-tx">
                      <div className={`wallet-tx-icon ${tx.type}`}>{tx.icon}</div>
                      <div>
                        <div className="wallet-tx-title">{tx.title}</div>
                        <div className="wallet-tx-sub">{tx.sub}</div>
                      </div>
                      <div className={`wallet-tx-amt ${tx.type}`}>{tx.amt}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Features */}
            <div>
              <div className="section-tag">Seller Wallet System</div>
              <h2 className="section-h2 dark">
                Ek Wallet Jahan<br />
                <span>Sab Kuch Clear Ho</span>
              </h2>
              <p className="section-desc gray">
                Har transaction, har deduction, har earning — sab kuch aapke seller wallet mein
                real-time dikhta hai. Koi guessing game nahi.
              </p>

              <div className="wallet-features">
                {[
                  {
                    icon: "📊",
                    title: "Real-time Transaction History",
                    desc: "Har order ki earning, har charge, har return adjustment — chronological order mein clearly listed.",
                  },
                  {
                    icon: "🔔",
                    title: "Instant Payment Notifications",
                    desc: "Settlement transfer hote hi SMS aur dashboard notification milta hai. Kabhi dhoka nahi.",
                  },
                  {
                    icon: "📥",
                    title: "Downloadable Reports",
                    desc: "Monthly aur weekly reports download karo — GST filing aur accounting ke liye perfect.",
                  },
                  {
                    icon: "🏦",
                    title: "Direct Bank Integration",
                    desc: "Apna bank account ek baar link karo — NEFT/IMPS/RTGS se automatic settlement ho jaata hai.",
                  },
                ].map((f, i) => (
                  <div key={i} className="wallet-feat-item">
                    <div className="wallet-feat-icon">{f.icon}</div>
                    <div>
                      <div className="wallet-feat-title">{f.title}</div>
                      <div className="wallet-feat-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ PAYMENT METHODS ══════ */}
      <section className="section methods-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-tag">Customer Payment Methods</div>
            <h2 className="section-h2 dark">
              Customers Jo Bhi Method Use Karen,<br />
              <span>Aapko Payment Milegi</span>
            </h2>
            <p className="section-desc gray" style={{ maxWidth: 520, margin: "0 auto 48px" }}>
              YourBaazar har popular payment method support karta hai — taaki koi bhi customer
              payment karne mein rukawat na aaye.
            </p>
          </div>
          <div className="methods-grid">
            {[
              { icon: "📱", name: "UPI Payments", desc: "GPay, PhonePe, Paytm, BHIM — sabse popular method", badge: "Most Popular", badgeClass: "popular" },
              { icon: "💳", name: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay — sab accepted", badge: "Widely Used", badgeClass: "active" },
              { icon: "🏦", name: "Net Banking", desc: "Sabhi major Indian banks supported hain", badge: "Available", badgeClass: "active" },
              { icon: "💰", name: "Cash on Delivery", desc: "COD option available — customers ki pehli pasand", badge: "High Demand", badgeClass: "popular" },
            ].map((m, i) => (
              <div key={i} className="method-card">
                <span className="method-icon">{m.icon}</span>
                <div className="method-name">{m.name}</div>
                <div className="method-desc">{m.desc}</div>
                <span className={`method-badge ${m.badgeClass}`}>{m.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ IMPORTANT RULES ══════ */}
      <section className="section rules-section">
        <div className="section-inner">
          <div style={{ textAlign: "center" }}>
            <div className="section-tag" style={{ background: "rgba(255,107,0,0.12)", color: "#FF8C00" }}>
              Important Rules
            </div>
            <h2 className="section-h2 white">
              Payment Policy —<br />
              <span>Jo Yaad Rakhna Zaroori Hai</span>
            </h2>
            <p className="section-desc light" style={{ maxWidth: 520, margin: "0 auto 52px" }}>
              Yeh rules follow karo taaki payments kabhi stuck na ho aur koi issue na aaye.
            </p>
          </div>
          <div className="rules-grid">
            {[
              {
                num: "01",
                title: "Bank Details Ekdum Sahi Daalein",
                points: [
                  "Account number, IFSC, naam — sab kuch error-free hona chahiye",
                  "Galat details ki wajah se payment fail hoti hai",
                  "Reprocessing charges bhi lag sakte hain wrong details pe",
                  "Dashboard mein bank details kabhi bhi update kar sakte ho",
                ],
              },
              {
                num: "02",
                title: "Settlement Cycle Strictly Weekly Hai",
                points: [
                  "Sirf Friday raat tak delivered orders count hote hain",
                  "Saturday deliver hua order agla Monday receive hoga",
                  "Early settlement ya advance possible nahi hai",
                  "Agar bank holiday ho toh next business day transfer hoga",
                ],
              },
              {
                num: "03",
                title: "Returns Ka Hisaab Clear Hai",
                points: [
                  "Valid return ka amount agle settlement mein adjust hoga",
                  "Refund seedha customer ko diya jaata hai YourBaazar ke through",
                  "Return status real-time dashboard mein track karo",
                  "Dispute hone par YourBaazar ki final decision manyog hogi",
                ],
              },
              {
                num: "04",
                title: "KYC aur Documents Updated Rakho",
                points: [
                  "Outdated KYC hone par settlement temporarily hold ho sakta hai",
                  "GST details current aur valid hone chahiye",
                  "Koi bhi document update ka request email pe aayega",
                  "Re-verification anytime ho sakta hai YourBaazar ki discretion pe",
                ],
              },
            ].map((r, i) => (
              <div key={i} className="rule-card">
                <div className="rule-header">
                  <div className="rule-num">{r.num}</div>
                  <div className="rule-title">{r.title}</div>
                </div>
                <ul className="rule-points">
                  {r.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Full policy link */}
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link
              href="https://yourbaazar.com/seller/sellers_privacy_policy/"
              target="_blank"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                color: "#FF8C00", fontWeight: 700, fontSize: 15, textDecoration: "none",
                background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.2)",
                padding: "12px 24px", borderRadius: 12
              }}
            >
              📄 Complete Seller Policy Padho →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════ CTA ══════ */}
      <section className="pay-cta">
        <div className="pay-cta-bg" style={{ width: 500, height: 500, top: -150, right: -100 }} />
        <div className="pay-cta-bg" style={{ width: 300, height: 300, bottom: -100, left: -50 }} />
        <h2>
          Sell Karo, Kamaao —<br />
          Har Monday Ko! 💸
        </h2>
        <p>
          Join karo aur weekly apne bank account mein paise dekho. Zero risk, zero hidden fees.
        </p>
        <div className="cta-btns">
          <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="btn-white">
            🚀 Abhi Seller Bano — Free
          </Link>
          <Link href="/contact" className="btn-ghost-white">
            Contact Karo →
          </Link>
        </div>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13.5, marginTop: 20, position: "relative", zIndex: 1 }}>
          📞 +91-9758464721 &nbsp;|&nbsp; ✉️ sellersupport@yourbaazarseller.com
        </p>
      </section>
    </main>
  );
}
