import Link from "next/link";

export const metadata = {
  title: "Orders & Returns Policy for Sellers | YourBaazar",
  description:
    "YourBaazar ka seller returns policy — valid return reasons, step-by-step return process, auto reverse logistics, refund adjustment in wallet. Orders manage karo aur returns handle karo stress-free.",
  keywords: [
    "yourbaazar returns policy", "seller return policy india",
    "ecommerce return process seller india", "reverse logistics seller india",
    "order management seller platform india", "yourbaazar order returns",
    "valid returns ecommerce india", "seller refund policy india",
    "online marketplace return rules india", "yourbaazar dispute resolution",
    "seller order cancellation policy india", "yourbaazar return window",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/returns/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/returns/",
    siteName: "YourBaazar",
    title: "Orders & Returns Policy | YourBaazar Seller",
    description: "Valid returns, auto reverse logistics, fair dispute resolution. Seller ke liye transparent aur simple.",
    images: [{ url: "https://yourbaazar.com/og-returns.jpg", width: 1200, height: 630, alt: "YourBaazar Returns Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orders & Returns Policy | YourBaazar Seller",
    description: "Valid returns, auto reverse logistics, fair dispute resolution.",
    images: ["https://yourbaazar.com/og-returns.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

function ReturnsJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://yourbaazar.com/seller/returns/#webpage",
        url: "https://yourbaazar.com/seller/returns/",
        name: "Orders & Returns Policy | YourBaazar Seller",
        description: "Valid return reasons, return process, reverse logistics, refund adjustment.",
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Orders & Returns", item: "https://yourbaazar.com/seller/returns/" },
          ],
        },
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
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "YourBaazar pe kaun si returns valid hain?", acceptedAnswer: { "@type": "Answer", text: "Damaged product, wrong product, defective item, ya description mismatch — yeh sab valid return reasons hain. Buyer's remorse ya used products accepted nahi hote." } },
          { "@type": "Question", name: "Return process mein kitna time lagta hai?", acceptedAnswer: { "@type": "Answer", text: "Return approve ke baad reverse pickup 2-4 business days, product seller tak 3-7 din mein. Refund adjustment next settlement mein." } },
          { "@type": "Question", name: "Seller valid return refuse kar sakta hai kya?", acceptedAnswer: { "@type": "Answer", text: "Nahi. Valid returns refuse karna allowed nahi — penalty aur seller rating impact hoti hai. YourBaazar reverse logistics handle karta hai." } },
          { "@type": "Question", name: "Return ka refund customer ko kaise milta hai?", acceptedAnswer: { "@type": "Answer", text: "Customer ka refund YourBaazar directly process karta hai. Return amount seller ke wallet se automatically adjust hoti hai next settlement mein." } },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Returns() {
  return (
    <main style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0D0D0D", overflowX: "hidden" }}>
      <ReturnsJsonLd />      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--o:#FF6B00;--o2:#FF8C00;--dark:#0D0D0D;--warm:#FFFBF7;}

        /* HERO */
        .hero{background:linear-gradient(160deg,#0D0D0D 0%,#1a0800 55%,#0D0D0D 100%);padding:96px 24px 84px;position:relative;overflow:hidden;text-align:center;}
        .hero-mesh{position:absolute;inset:0;background-image:linear-gradient(rgba(255,107,0,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,0,.055) 1px,transparent 1px);background-size:52px 52px;mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 35%,transparent 80%);}
        .hero-orb{position:absolute;border-radius:50%;background:radial-gradient(ellipse,rgba(255,107,0,.18) 0%,transparent 65%);}
        .hero-inner{position:relative;z-index:10;max-width:840px;margin:0 auto;}
        .chip{display:inline-flex;align-items:center;gap:8px;background:rgba(255,107,0,.12);border:1px solid rgba(255,107,0,.25);color:#FF8C00;font-size:12.5px;font-weight:700;padding:7px 18px;border-radius:99px;letter-spacing:1px;text-transform:uppercase;margin-bottom:22px;animation:up .5s ease both;}
        .chip-dot{width:7px;height:7px;border-radius:50%;background:#FF6B00;animation:blink 1.4s infinite;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
        .hero-h1{font-family:'Syne',sans-serif;font-size:clamp(38px,5.8vw,64px);font-weight:900;line-height:1.06;letter-spacing:-1.5px;color:white;margin-bottom:20px;animation:up .55s ease .1s both;}
        .hero-h1 em{font-style:normal;background:linear-gradient(90deg,#FF6B00,#FFB347);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .hero-p{color:rgba(255,255,255,.6);font-size:18px;line-height:1.72;max-width:600px;margin:0 auto 44px;animation:up .55s ease .18s both;}
        .hero-pills{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;animation:up .55s ease .28s both;}
        .hp{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:14px 20px;backdrop-filter:blur(10px);transition:all .3s;}
        .hp:hover{background:rgba(255,107,0,.1);border-color:rgba(255,107,0,.3);}
        .hp-num{font-family:'Syne',sans-serif;font-size:22px;font-weight:900;color:#FF8C00;}
        .hp-label{color:rgba(255,255,255,.5);font-size:12.5px;font-weight:500;}

        /* COMMONS */
        .sec{padding:88px 24px;}
        .wrap{max-width:1100px;margin:0 auto;}
        .tag{display:inline-block;background:rgba(255,107,0,.1);border:1px solid rgba(255,107,0,.18);color:var(--o);font-size:11.5px;font-weight:700;padding:5px 14px;border-radius:99px;letter-spacing:1.3px;text-transform:uppercase;margin-bottom:14px;}
        .tag.lt{background:rgba(255,107,0,.12);border-color:rgba(255,107,0,.25);color:#FF8C00;}
        .h2{font-family:'Syne',sans-serif;font-size:clamp(28px,3.8vw,46px);font-weight:800;line-height:1.1;letter-spacing:-1px;margin-bottom:12px;}
        .h2.dark{color:#0D0D0D;}.h2.white{color:white;}.h2 span{color:var(--o);}
        .sub{font-size:16.5px;line-height:1.72;max-width:540px;margin-bottom:48px;}
        .sub.gray{color:#6B7280;}.sub.muted{color:rgba(255,255,255,.55);}
        .center{text-align:center;}.center .sub{margin-left:auto;margin-right:auto;}

        /* ORDER LIFECYCLE */
        .lifecycle-sec{background:var(--warm);}
        .lc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;position:relative;}
        @media(max-width:900px){.lc-grid{grid-template-columns:repeat(2,1fr);}}
        @media(max-width:500px){.lc-grid{grid-template-columns:1fr;}}
        .lc-connector{position:absolute;top:44px;left:12.5%;right:12.5%;height:2px;background:linear-gradient(90deg,#FF6B00,#FFB347,rgba(255,107,0,.25));z-index:0;}
        @media(max-width:900px){.lc-connector{display:none;}}
        .lc-card{position:relative;z-index:1;text-align:center;padding:0 16px 32px;}
        .lc-num{
          width:88px;height:88px;margin:0 auto 18px;border-radius:24px;
          background:linear-gradient(135deg,#FF6B00,#FF8C00);
          display:flex;align-items:center;justify-content:center;font-size:34px;
          box-shadow:0 10px 30px rgba(255,107,0,.38);transition:all .3s;
        }
        .lc-card:hover .lc-num{transform:translateY(-6px) scale(1.06);box-shadow:0 18px 44px rgba(255,107,0,.5);}
        .lc-step{display:inline-block;background:rgba(255,107,0,.1);border:1px solid rgba(255,107,0,.2);color:var(--o);font-size:11px;font-weight:700;padding:3px 10px;border-radius:99px;letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;}
        .lc-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#0D0D0D;margin-bottom:7px;}
        .lc-desc{color:#6B7280;font-size:13px;line-height:1.6;}

        /* DASHBOARD PREVIEW */
        .dash-sec{background:#0D0D0D;}
        .dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:center;}
        @media(max-width:860px){.dash-grid{grid-template-columns:1fr;gap:40px;}}
        .dash-ui{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:28px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.3);}
        .dash-header{background:rgba(255,107,0,.1);border-bottom:1px solid rgba(255,107,0,.15);padding:14px 20px;display:flex;align-items:center;gap:8px;}
        .dh-dot{width:10px;height:10px;border-radius:50%;}
        .dh-title{color:rgba(255,255,255,.6);font-size:13px;font-weight:600;margin-left:4px;}
        .dash-body{padding:20px;}
        .dash-tabs{display:flex;gap:8px;margin-bottom:16px;}
        .dash-tab{padding:7px 16px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;transition:all .2s;}
        .dash-tab.active{background:rgba(255,107,0,.15);color:#FF8C00;border:1px solid rgba(255,107,0,.3);}
        .dash-tab.inactive{background:rgba(255,255,255,.05);color:rgba(255,255,255,.4);border:1px solid transparent;}
        .order-row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:rgba(255,255,255,.03);border-radius:12px;margin-bottom:8px;border:1px solid rgba(255,255,255,.05);transition:all .2s;}
        .order-row:hover{background:rgba(255,107,0,.06);border-color:rgba(255,107,0,.15);}
        .or-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
        .or-icon.new{background:rgba(59,130,246,.15);}
        .or-icon.packed{background:rgba(255,107,0,.15);}
        .or-icon.transit{background:rgba(168,85,247,.15);}
        .or-icon.done{background:rgba(34,197,94,.15);}
        .or-icon.return{background:rgba(239,68,68,.1);}
        .or-id{color:rgba(255,255,255,.75);font-size:13px;font-weight:700;}
        .or-name{color:rgba(255,255,255,.4);font-size:11.5px;margin-top:1px;}
        .or-badge{margin-left:auto;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:99px;white-space:nowrap;}
        .or-badge.new{background:rgba(59,130,246,.12);color:#60a5fa;}
        .or-badge.packed{background:rgba(255,107,0,.12);color:#FF8C00;}
        .or-badge.transit{background:rgba(168,85,247,.12);color:#c084fc;}
        .or-badge.done{background:rgba(34,197,94,.12);color:#4ade80;}
        .or-badge.return{background:rgba(239,68,68,.1);color:#f87171;}
        .or-amt{color:white;font-weight:700;font-size:14px;margin-left:8px;white-space:nowrap;}

        .dash-feats{}
        .df-item{display:flex;gap:16px;align-items:flex-start;padding:18px 0;border-bottom:1px solid rgba(255,255,255,.06);}
        .df-item:last-child{border-bottom:none;}
        .df-icon{width:48px;height:48px;flex-shrink:0;border-radius:14px;background:rgba(255,107,0,.12);display:flex;align-items:center;justify-content:center;font-size:21px;transition:all .3s;}
        .df-item:hover .df-icon{background:linear-gradient(135deg,#FF6B00,#FF8C00);}
        .df-title{font-family:'Syne',sans-serif;font-size:17px;font-weight:700;color:white;margin-bottom:4px;}
        .df-desc{color:rgba(255,255,255,.5);font-size:14px;line-height:1.6;}

        /* VALID RETURNS */
        .valid-sec{background:white;}
        .valid-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        @media(max-width:768px){.valid-grid{grid-template-columns:1fr;}}
        .valid-card{border-radius:22px;padding:32px 26px;transition:all .3s;}
        .valid-card.accept{background:rgba(34,197,94,.05);border:1.5px solid rgba(34,197,94,.2);}
        .valid-card.reject{background:rgba(239,68,68,.04);border:1.5px solid rgba(239,68,68,.15);}
        .valid-card.caution{background:rgba(234,179,8,.05);border:1.5px solid rgba(234,179,8,.2);}
        .valid-card:hover{transform:translateY(-5px);}
        .valid-card.accept:hover{box-shadow:0 16px 40px rgba(34,197,94,.1);}
        .valid-card.reject:hover{box-shadow:0 16px 40px rgba(239,68,68,.08);}
        .valid-card.caution:hover{box-shadow:0 16px 40px rgba(234,179,8,.1);}
        .valid-icon{font-size:40px;display:block;margin-bottom:16px;}
        .valid-type{font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:8px;}
        .valid-type.accept{color:#16a34a;}
        .valid-type.reject{color:#dc2626;}
        .valid-type.caution{color:#ca8a04;}
        .valid-title{font-family:'Syne',sans-serif;font-size:20px;font-weight:700;color:#0D0D0D;margin-bottom:12px;}
        .valid-list{list-style:none;padding:0;margin:0;}
        .valid-list li{font-size:14px;color:#4B5563;line-height:1.6;padding:7px 0;border-bottom:1px dashed rgba(0,0,0,.07);display:flex;gap:8px;align-items:flex-start;}
        .valid-list li:last-child{border-bottom:none;}

        /* RETURN PROCESS */
        .rprocess-sec{background:#0D0D0D;}
        .rp-timeline{max-width:820px;margin:0 auto;position:relative;}
        .rp-timeline::before{content:'';position:absolute;left:40px;top:0;bottom:0;width:2px;background:linear-gradient(180deg,#FF6B00,#FFB347,rgba(255,107,0,.2));}
        @media(max-width:600px){.rp-timeline::before{left:26px;}}
        .rp-item{display:flex;gap:28px;margin-bottom:28px;position:relative;}
        .rp-item:last-child{margin-bottom:0;}
        .rp-dot{width:80px;height:80px;flex-shrink:0;border-radius:22px;background:linear-gradient(135deg,#FF6B00,#FF8C00);display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 8px 28px rgba(255,107,0,.35);position:relative;z-index:1;}
        @media(max-width:600px){.rp-dot{width:54px;height:54px;font-size:20px;border-radius:15px;}}
        .rp-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:24px 26px;flex:1;transition:all .3s;}
        .rp-card:hover{background:rgba(255,107,0,.05);border-color:rgba(255,107,0,.2);transform:translateX(4px);}
        .rp-who{display:inline-block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:3px 10px;border-radius:99px;margin-bottom:10px;}
        .rp-who.customer{background:rgba(59,130,246,.12);color:#60a5fa;}
        .rp-who.platform{background:rgba(168,85,247,.12);color:#c084fc;}
        .rp-who.seller{background:rgba(255,107,0,.12);color:#FF8C00;}
        .rp-who.auto{background:rgba(34,197,94,.12);color:#4ade80;}
        .rp-title{font-family:'Syne',sans-serif;font-size:20px;font-weight:700;color:white;margin-bottom:7px;}
        .rp-desc{color:rgba(255,255,255,.52);font-size:14px;line-height:1.65;}
        .rp-note{display:flex;gap:6px;align-items:flex-start;background:rgba(255,255,255,.04);border-radius:10px;padding:10px 12px;margin-top:12px;color:rgba(255,255,255,.4);font-size:12.5px;line-height:1.5;}
        .rp-note-icon{color:#FF6B00;flex-shrink:0;}

        /* PENALTY TABLE */
        .penalty-sec{background:var(--warm);}
        .ptable-wrap{background:white;border:1.5px solid #F0EDE8;border-radius:24px;overflow:hidden;max-width:900px;margin:0 auto;box-shadow:0 12px 40px rgba(0,0,0,.05);}
        .ptable-head{background:linear-gradient(135deg,#FF6B00,#FF8C00);padding:22px 30px;}
        .ptable-head-title{font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:white;display:flex;align-items:center;gap:10px;}
        .ptable-head-sub{color:rgba(255,255,255,.75);font-size:14px;margin-top:4px;}
        table.pt{width:100%;border-collapse:collapse;}
        table.pt th{background:rgba(255,107,0,.07);padding:14px 24px;text-align:left;font-size:12px;font-weight:700;color:var(--o);letter-spacing:1px;text-transform:uppercase;}
        table.pt td{padding:16px 24px;font-size:14.5px;border-bottom:1px solid #F0EDE8;vertical-align:middle;}
        table.pt tr:last-child td{border-bottom:none;}
        table.pt tr:hover td{background:rgba(255,107,0,.02);}
        .ptag{display:inline-block;font-size:12.5px;font-weight:700;padding:4px 12px;border-radius:99px;}
        .ptag.high{background:rgba(239,68,68,.1);color:#dc2626;border:1px solid rgba(239,68,68,.2);}
        .ptag.med{background:rgba(234,179,8,.1);color:#ca8a04;border:1px solid rgba(234,179,8,.2);}
        .ptag.low{background:rgba(34,197,94,.1);color:#16a34a;border:1px solid rgba(34,197,94,.2);}
        @media(max-width:700px){table.pt thead{display:none;}table.pt td{display:block;padding:8px 18px;}table.pt tr{display:block;border-bottom:2px solid #F0EDE8;padding:10px 0;}}

        /* SELLER TIPS */
        .tips-sec{background:#0D0D0D;}
        .tips-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        @media(max-width:768px){.tips-grid{grid-template-columns:1fr;}}
        .tip-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:32px 26px;transition:all .3s;}
        .tip-card:hover{background:rgba(255,107,0,.06);border-color:rgba(255,107,0,.22);transform:translateY(-5px);}
        .tip-icon{font-size:40px;display:block;margin-bottom:16px;}
        .tip-title{font-family:'Syne',sans-serif;font-size:19px;font-weight:700;color:white;margin-bottom:10px;}
        .tip-desc{color:rgba(255,255,255,.52);font-size:14px;line-height:1.65;}
        .tip-badge{display:inline-block;margin-top:14px;background:rgba(255,107,0,.12);border:1px solid rgba(255,107,0,.2);color:#FF8C00;font-size:12.5px;font-weight:700;padding:5px 12px;border-radius:99px;}

        /* FAQ */
        .faq-sec{background:white;}
        .faq-list{max-width:780px;margin:0 auto;}
        .faq-item{border:1.5px solid #F0EDE8;border-radius:16px;margin-bottom:10px;overflow:hidden;transition:border-color .3s;}
        .faq-item:hover{border-color:rgba(255,107,0,.3);}
        .faq-q{padding:20px 24px;font-weight:700;font-size:15.5px;color:#0D0D0D;display:flex;align-items:center;justify-content:space-between;gap:12px;}
        .faq-q-icon{width:28px;height:28px;border-radius:8px;background:#FFF2E8;color:var(--o);font-size:18px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
        .faq-a{padding:0 24px 20px;color:#6B7280;font-size:14.5px;line-height:1.7;border-top:1px solid #F5F5F5;padding-top:14px;}

        /* CTA */
        .cta-sec{background:linear-gradient(135deg,#FF6B00,#FF8C00,#FF6B00);background-size:200%;animation:grad 5s ease infinite;padding:96px 24px;text-align:center;position:relative;overflow:hidden;}
        @keyframes grad{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
        .cta-orb{position:absolute;border-radius:50%;background:rgba(255,255,255,.05);}
        .cta-h2{font-family:'Syne',sans-serif;font-size:clamp(30px,4.5vw,52px);font-weight:900;color:white;letter-spacing:-1px;margin-bottom:14px;position:relative;z-index:1;}
        .cta-p{color:rgba(255,255,255,.8);font-size:18px;margin-bottom:36px;position:relative;z-index:1;}
        .cta-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;position:relative;z-index:1;}
        .btn-w{padding:16px 36px;border-radius:14px;background:white;color:var(--o);font-weight:800;font-size:16px;text-decoration:none;box-shadow:0 8px 28px rgba(0,0,0,.14);transition:all .3s;}
        .btn-w:hover{transform:translateY(-3px);box-shadow:0 14px 36px rgba(0,0,0,.2);}
        .btn-g{padding:15px 28px;border-radius:14px;border:2px solid rgba(255,255,255,.45);color:white;font-weight:700;font-size:16px;text-decoration:none;transition:all .3s;}
        .btn-g:hover{background:rgba(255,255,255,.1);border-color:white;}
        @keyframes up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="hero-mesh" />
        <div className="hero-orb" style={{ width: 800, height: 800, top: -350, left: "50%", transform: "translateX(-50%)" }} />
        <div className="hero-inner">
          <div className="chip"><span className="chip-dot" />📦 Orders & Returns</div>
          <h1 className="hero-h1">Orders Manage Karo,<br /><em>Returns Handle Karo —</em><br />Bina Stress Ke</h1>
          <p className="hero-p">
            YourBaazar ka order management system itna clear hai ki aapko
            kuch alag se yaad nahi rakhna padega. Har step automated, transparent, aur fair.
          </p>
          <div className="hero-pills">
            {[
              { num: "24/7", label: "Order Tracking" },
              { num: "Valid", label: "Returns Only" },
              { num: "Auto", label: "Reverse Logistics" },
              { num: "Fair", label: "Dispute Resolution" },
            ].map((p, i) => (
              <div key={i} className="hp">
                <div><div className="hp-num">{p.num}</div><div className="hp-label">{p.label}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ORDER LIFECYCLE ═══ */}
      <section className="sec lifecycle-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Order Journey</div>
            <h2 className="h2 dark">Ek Order Ka Poora<br /><span>Lifecycle Yahan Hai</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 52px" }}>
              Order place hone se lekar payment settlement tak — har stage clear hai.
            </p>
          </div>
          <div className="lc-grid">
            <div className="lc-connector" />
            {[
              { emoji: "🛒", step: "Stage 1", title: "Order Placed", desc: "Customer ne order place kiya. Aapko dashboard + notification milta hai turant." },
              { emoji: "⚙️", step: "Stage 2", title: "Processing", desc: "Aap order accept karte ho, product pack karte ho, label print karte ho." },
              { emoji: "🚚", step: "Stage 3", title: "In Transit", desc: "Courier pickup ho gaya. Real-time tracking active ho jaati hai." },
              { emoji: "✅", step: "Stage 4", title: "Delivered + Paid", desc: "Customer ko mila, confirmed. Earning wallet mein credit. Settlement cycle mein count." },
            ].map((s, i) => (
              <div key={i} className="lc-card">
                <span className="lc-step">{s.step}</span>
                <div className="lc-num">{s.emoji}</div>
                <div className="lc-title">{s.title}</div>
                <div className="lc-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DASHBOARD MANAGEMENT ═══ */}
      <section className="sec dash-sec">
        <div className="wrap">
          <div className="dash-grid">
            <div>
              <div className="dash-ui">
                <div className="dash-header">
                  <div className="dh-dot" style={{ background: "#FF5F57" }} />
                  <div className="dh-dot" style={{ background: "#FEBC2E" }} />
                  <div className="dh-dot" style={{ background: "#28C840" }} />
                  <span className="dh-title">Order Management Dashboard</span>
                </div>
                <div className="dash-body">
                  <div className="dash-tabs">
                    <div className="dash-tab active">All Orders (48)</div>
                    <div className="dash-tab inactive">Returns (3)</div>
                    <div className="dash-tab inactive">Disputes (1)</div>
                  </div>
                  {[
                    { icon: "🆕", cls: "new", id: "#YB-9241", name: "Priya S. • Delhi", badge: "New Order", bCls: "new", amt: "₹680" },
                    { icon: "📦", cls: "packed", id: "#YB-9238", name: "Amit K. • Lucknow", badge: "Packed", bCls: "packed", amt: "₹1,240" },
                    { icon: "🚚", cls: "transit", id: "#YB-9231", name: "Neha R. • Mumbai", badge: "In Transit", bCls: "transit", amt: "₹890" },
                    { icon: "✅", cls: "done", id: "#YB-9224", name: "Rohit M. • Pune", badge: "Delivered", bCls: "done", amt: "₹560" },
                    { icon: "🔄", cls: "return", id: "#YB-9218", name: "Kavya T. • Chennai", badge: "Return Request", bCls: "return", amt: "₹740" },
                  ].map((o, i) => (
                    <div key={i} className="order-row">
                      <div className={`or-icon ${o.cls}`}>{o.icon}</div>
                      <div>
                        <div className="or-id">{o.id}</div>
                        <div className="or-name">{o.name}</div>
                      </div>
                      <span className={`or-badge ${o.bCls}`}>{o.badge}</span>
                      <span className="or-amt">{o.amt}</span>
                    </div>
                  ))}
                  <div style={{ textAlign: "center", marginTop: 14, color: "rgba(255,255,255,.3)", fontSize: 12, fontWeight: 600 }}>
                    + 43 more orders in dashboard
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="tag lt">Dashboard Features</div>
              <h2 className="h2 white">Sab Kuch Ek<br /><span>Jagah Manage Karo</span></h2>
              <p className="sub muted">
                YourBaazar seller dashboard pe aapke saare orders ka complete control
                aapke haath mein hai — real-time, 24/7.
              </p>
              <div className="dash-feats">
                {[
                  { icon: "📋", title: "One-Click Order Management", desc: "Accept, pack, dispatch — sab kuch ek click mein. Complex workflow bilkul nahi." },
                  { icon: "🔔", title: "Instant New Order Alerts", desc: "Naya order aate hi push notification, SMS — kabhi koi order miss na ho." },
                  { icon: "📊", title: "Sales Analytics & Reports", desc: "Kaunse products best sell ho rahe hain, kaunsa time peak hai — sab dekho." },
                  { icon: "📥", title: "Invoice & Label Generation", desc: "GST invoice aur shipping label automatically generate ho jaata hai." },
                ].map((f, i) => (
                  <div key={i} className="df-item">
                    <div className="df-icon">{f.icon}</div>
                    <div><div className="df-title">{f.title}</div><div className="df-desc">{f.desc}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VALID / INVALID RETURNS ═══ */}
      <section className="sec valid-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Return Eligibility</div>
            <h2 className="h2 dark">Kaunsi Return Valid Hai,<br /><span>Kaunsi Nahi — Ekdum Clear</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 48px" }}>
              YourBaazar ka return policy seller aur customer dono ke liye fair hai.
              Koi bhi return automatically valid nahi hoti — genuine reasons pe hi process hoti hai.
            </p>
          </div>
          <div className="valid-grid">
            <div className="valid-card accept">
              <span className="valid-icon">✅</span>
              <div className="valid-type accept">Accepted Returns</div>
              <div className="valid-title">Yeh Returns Hamesha Valid Hain</div>
              <ul className="valid-list">
                {[
                  "Product damaged ya broken condition mein mila",
                  "Wrong product deliver hua (galat item)",
                  "Product defective hai ya kaam nahi kar raha",
                  "Product description se bilkul match nahi karta",
                  "Expired product deliver hua",
                  "Incomplete order (missing parts/items)",
                ].map((r, i) => <li key={i}><span>✅</span>{r}</li>)}
              </ul>
            </div>

            <div className="valid-card reject">
              <span className="valid-icon">❌</span>
              <div className="valid-type reject">Rejected Returns</div>
              <div className="valid-title">Yeh Returns Accept Nahi Honge</div>
              <ul className="valid-list">
                {[
                  "Customer ka mann badal gaya (buyer's remorse)",
                  "Product use kar liya, ab return chahiye",
                  "Product original packaging mein nahi hai",
                  "Return window expire ho gayi (policy ke baad)",
                  "Customer-caused damage claim karna",
                  "Bina valid reason ke return request",
                ].map((r, i) => <li key={i}><span>❌</span>{r}</li>)}
              </ul>
            </div>

            <div className="valid-card caution">
              <span className="valid-icon">⚠️</span>
              <div className="valid-type caution">Case-by-Case Review</div>
              <div className="valid-title">Yeh Returns Review Ke Baad Decide Honge</div>
              <ul className="valid-list">
                {[
                  "Size ya fit issue (apparel/footwear)",
                  "Color slight difference (lighting/screen issue)",
                  "Partial order dissatisfaction",
                  "Late delivery se related complaints",
                  "Packaging damaged but product intact",
                  "First-time customer fraud indicators",
                ].map((r, i) => <li key={i}><span>⚠️</span>{r}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ RETURN PROCESS ═══ */}
      <section className="sec rprocess-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag lt">Step-by-Step</div>
            <h2 className="h2 white" style={{ marginBottom: 52 }}>Return Request Se Paise Wapas Tak —<br /><span>Poora Process</span></h2>
          </div>
          <div className="rp-timeline">
            {[
              {
                emoji: "📱", who: "customer", whoLabel: "Customer Action",
                title: "Customer Return Request Karta Hai",
                desc: "Customer apne order dashboard pe 'Return Request' initiate karta hai. Reason select karta hai aur evidence (photo/video) upload karta hai.",
                note: "⏰ Return window: delivery ke baad defined period ke andar",
              },
              {
                emoji: "🔍", who: "platform", whoLabel: "YourBaazar Review",
                title: "YourBaazar Return Review Karta Hai",
                desc: "Hamare team evidence check karta hai. Valid reason hai toh return approve. Invalid ya insufficient evidence hoti hai toh request reject hoti hai.",
                note: "⚡ Review time: usually 24–48 hours mein",
              },
              {
                emoji: "📦", who: "auto", whoLabel: "Automatic Process",
                title: "Reverse Logistics Automatically Trigger Hoti Hai",
                desc: "Return approve hone pe reverse pickup automatically assign hota hai. Courier partner customer ke location se product pick up karta hai.",
                note: "✅ Seller ko kuch arrange nahi karna padta — YourBaazar handle karta hai",
              },
              {
                emoji: "🏠", who: "seller", whoLabel: "Seller Receives",
                title: "Product Aapke Paas Wapas Aata Hai",
                desc: "Product aapke registered address pe deliver kiya jaata hai. Condition check karo aur agar product re-sellable hai toh inventory mein wapas add karo.",
                note: "📸 Receiving time pe photo lena best practice hai",
              },
              {
                emoji: "💸", who: "auto", whoLabel: "Auto Settlement",
                title: "Refund & Wallet Adjustment Automatic",
                desc: "Customer ka refund YourBaazar directly process karta hai. Return amount aapke wallet se automatically adjust hota hai aur next settlement mein clearly dikhta hai.",
                note: "📊 Complete return history dashboard mein always available",
              },
            ].map((s, i) => (
              <div key={i} className="rp-item">
                <div className="rp-dot">{s.emoji}</div>
                <div className="rp-card">
                  <span className={`rp-who ${s.who}`}>{s.whoLabel}</span>
                  <div className="rp-title">{s.title}</div>
                  <div className="rp-desc">{s.desc}</div>
                  <div className="rp-note"><span className="rp-note-icon">→</span><span>{s.note}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PENALTY TABLE ═══ */}
      <section className="sec penalty-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Seller Responsibilities</div>
            <h2 className="h2 dark">Yeh Galtiyan Mat Karna —<br /><span>Penalty Lagti Hai</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 44px" }}>
              Transparent platform ke liye clear rules zaroori hain. Yeh rules follow karo aur koi issue nahi aayega.
            </p>
          </div>
          <div className="ptable-wrap">
            <div className="ptable-head">
              <div className="ptable-head-title">⚠️ Seller Violation & Penalty Guide</div>
              <div className="ptable-head-sub">Yeh avoid karo — simple!</div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="pt">
                <thead>
                  <tr>
                    <th>Violation</th>
                    <th>Consequence</th>
                    <th>Severity</th>
                    <th>How to Avoid</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { v: "Valid return refuse karna", c: "Penalty deduction + seller rating down", s: "high", a: "Hamesha valid returns accept karo" },
                    { v: "Fake / counterfeit product bechna", c: "Immediate account suspension", s: "high", a: "Sirf genuine products list karo" },
                    { v: "Wrong product ship karna", c: "Return cost seller ki + penalty", s: "high", a: "Order carefully verify karo before packing" },
                    { v: "Order bina reason cancel karna", c: "Rating penalty + warning", s: "med", a: "Accurate stock maintain karo" },
                    { v: "Late dispatch (48 hr se zyada)", c: "Seller performance score down", s: "med", a: "Orders time pe pack karo" },
                    { v: "Galat weight/dimensions declare", c: "Excess shipping charges", s: "med", a: "Sahi measurements accurate rakhon" },
                    { v: "Bina YourBaazar branding ke ship karna", c: "Warning + compliance notice", s: "low", a: "Hamesha branded packaging use karo" },
                    { v: "Stock discrepancy (overselling)", c: "Auto-cancellation + penalty", s: "med", a: "Dashboard mein stock always update rakho" },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{r.v}</td>
                      <td style={{ color: "#6B7280" }}>{r.c}</td>
                      <td><span className={`ptag ${r.s}`}>{r.s === "high" ? "High ⚠️" : r.s === "med" ? "Medium" : "Low"}</span></td>
                      <td style={{ color: "#16a34a", fontSize: 13.5, fontWeight: 600 }}>✅ {r.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SELLER TIPS ═══ */}
      <section className="sec tips-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag lt">Pro Tips</div>
            <h2 className="h2 white" style={{ marginBottom: 52 }}>Returns Kam Karo —<br /><span>Ye 6 Tips Follow Karo</span></h2>
          </div>
          <div className="tips-grid">
            {[
              { icon: "📸", title: "Killer Product Photos", desc: "Multiple angles, sahi lighting, real color — agar photos accurate hain toh customer ko 'ye waisa nahi tha' bolne ka mauka hi nahi milega.", badge: "Returns -40%" },
              { icon: "📝", title: "Super Accurate Descriptions", desc: "Material, size chart, weight, exact dimensions — sab kuch likho. Jo aap nahi likhoge, customer assume karega — aur assumption galat hogi.", badge: "Disputes -60%" },
              { icon: "📦", title: "Packing Me Koi Compromise Nahi", desc: "Transit damage sabse common return reason hai. Achi packing ek baar mein sahi karo — bubble wrap, hard box, sealed properly.", badge: "Damage returns -70%" },
              { icon: "✅", title: "Order Se Pehle Double Check", desc: "Galat product, galat size, galat color — ye sab packing ke time avoid ho jaate hain agar aap order carefully verify karo.", badge: "Wrong item -80%" },
              { icon: "⭐", title: "Quality Control Strict Rakho", desc: "Jo product list kiya hai woh dhoop mein bhi same quality ka hona chahiye. Inconsistency = returns = bad rating = less orders.", badge: "Quality issues -50%" },
              { icon: "📞", title: "Delivery Ke Baad Follow-up", desc: "Ek simple 'Aapko product mila? Sab theek hai?' message customer ko engaged rakhta hai aur problems pehle pakad leta hai.", badge: "Customer trust +90%" },
            ].map((t, i) => (
              <div key={i} className="tip-card">
                <span className="tip-icon">{t.icon}</span>
                <div className="tip-title">{t.title}</div>
                <div className="tip-desc">{t.desc}</div>
                <span className="tip-badge">{t.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="sec faq-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Common Doubts</div>
            <h2 className="h2 dark" style={{ marginBottom: 48 }}>Orders & Returns Ke Baare Mein<br /><span>Jo Pooche Jaate Hain</span></h2>
          </div>
          <div className="faq-list">
            {[
              { q: "Agar customer valid return request kare, toh kya mujhe product wapas lena hi padega?", a: "Haan, valid return requests accept karna mandatory hai. Refuse karne par penalty aur seller rating down hogi. YourBaazar reverse logistics handle karta hai — aapko sirf product receive karna hai." },
              { q: "Return mein kitna time lagta hai pura process mein?", a: "Return approve hone ke baad reverse pickup usually 2–4 business days mein hota hai. Product aapke paas pahunchne mein zone ke hisaab se 3–7 din lag sakte hain. Refund adjustment next settlement cycle mein reflect hota hai." },
              { q: "Agar customer false return claim kare (fraud), toh kya hoga?", a: "Agar aapke paas evidence hai (packed parcel photo, dispatch proof) ki product sahi tha, toh YourBaazar dispute process mein aapki behalf se investigate karta hai. Sahi evidence hone par aap protected ho." },
              { q: "Mujhe ek hafte mein kitne returns aate hain toh normal hai?", a: "Industry average 2–5% return rate hoti hai. Agar aapki return rate consistently zyada hai, toh product quality, photos, ya description check karo. Dashboard pe return rate analytics milti hai." },
              { q: "Return product reuse kar sakta hoon kya selling ke liye?", a: "Agar returned product undamaged aur sellable condition mein hai, toh haan — aap woh wapas inventory mein add kar sakte ho. Damaged condition mein aaya hai toh resell karna allowed nahi." },
              { q: "Order cancel karne ki policy kya hai?", a: "Valid reasons pe cancellation allowed hai (out of stock, damaged inventory). But frequent cancellations pe penalty aur seller score impact hota hai. Stock hamesha accurate maintain karo to avoid this." },
            ].map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">{f.q}<div className="faq-q-icon">+</div></div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="cta-sec">
        <div className="cta-orb" style={{ width: 500, height: 500, top: -150, right: -100 }} />
        <div className="cta-orb" style={{ width: 300, height: 300, bottom: -100, left: -50 }} />
        <h2 className="cta-h2">Sell Karo Confidently —<br />System Aapke Saath Hai! 💪</h2>
        <p className="cta-p">Fair returns, clear rules, aur full support — YourBaazar pe selling stress-free hai.</p>
        <div className="cta-btns">
          <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="btn-w">🚀 Abhi Seller Bano — Free</Link>
          <Link href="/payments" className="btn-g">Payment Details Dekho →</Link>
        </div>
        <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13.5, marginTop: 20, position: "relative", zIndex: 1 }}>
          📞 +91-9758464721 &nbsp;|&nbsp; ✉️ sellersupport@yourbaazarseller.com
        </p>
      </section>
    </main>
  );
}
