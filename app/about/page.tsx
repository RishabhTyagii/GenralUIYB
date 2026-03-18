import Link from "next/link";

export const metadata = {
  title: "About YourBaazar | India Ka Seller-First Online Marketplace",
  description:
    "YourBaazar ki kahani — Modinagar UP se shuru hua ek sapna jo aaj India ke 5,000+ sellers ki zindagi badal raha hai. Jaano humara mission, vision, aur seller-first platform.",
  keywords: [
    "about yourbaazar", "yourbaazar company story", "yourbaazar kya hai",
    "indian ecommerce startup 2023", "seller marketplace india",
    "modinagar ecommerce company up", "small seller platform india",
    "yourbaazar mission vision", "best ecommerce platform small sellers india",
    "local seller online india", "seller friendly marketplace india",
    "yourbaazar founders modinagar",
  ],
  alternates: { canonical: "https://yourbaazar.com/seller/about/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://yourbaazar.com/seller/about/",
    siteName: "YourBaazar",
    title: "About YourBaazar | India Ka Seller-First Marketplace",
    description: "5,000+ sellers, 28+ states, ₹0 fees. YourBaazar ki poori kahani yahan hai.",
    images: [{ url: "https://yourbaazar.com/og-about.jpg", width: 1200, height: 630, alt: "About YourBaazar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About YourBaazar | India Ka Seller-First Marketplace",
    description: "5,000+ sellers, 28+ states, ₹0 fees.",
    images: ["https://yourbaazar.com/og-about.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

function AboutJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://yourbaazar.com/seller/about/#webpage",
        url: "https://yourbaazar.com/seller/about/",
        name: "About YourBaazar | India Ka Seller-First Marketplace",
        description: "YourBaazar ki kahani, mission, vision aur 5000+ sellers ke saath journey.",
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "About", item: "https://yourbaazar.com/seller/about/" },
          ],
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://yourbaazar.com/#localbusiness",
        name: "YourBaazar",
        description: "India ke local sellers ke liye free ecommerce marketplace — zero investment, pan-India reach, weekly bank payments.",
        url: "https://yourbaazar.com",
        telephone: "+91-9758464721",
        email: "sellersupport@yourbaazarseller.com",
        foundingDate: "2023",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Modinagar",
          addressRegion: "Uttar Pradesh",
          postalCode: "201204",
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: "28.8318", longitude: "77.5811" },
        openingHoursSpecification: [{
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
          opens: "10:00", closes: "18:00",
        }],
        priceRange: "Free",
        areaServed: { "@type": "Country", name: "India" },
        knowsAbout: ["Ecommerce","Online Marketplace","Seller Platform","Pan India Delivery","Weekly Payment Settlement"],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function About() {
  return (
    <main style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0D0D0D", overflowX: "hidden" }}>
      <AboutJsonLd />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root { --o:#FF6B00; --o2:#FF8C00; --dark:#0D0D0D; --warm:#FFFBF7; }

        /* HERO */
        .hero {
          background: linear-gradient(160deg,#0D0D0D 0%,#1a0800 55%,#0D0D0D 100%);
          padding: 100px 24px 88px; position:relative; overflow:hidden; text-align:center;
        }
        .hero-grid {
          position:absolute;inset:0;
          background-image:linear-gradient(rgba(255,107,0,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,0,.055) 1px,transparent 1px);
          background-size:54px 54px;
          mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 35%,transparent 80%);
        }
        .hero-glow { position:absolute;border-radius:50%;background:radial-gradient(ellipse,rgba(255,107,0,.18) 0%,transparent 65%); }
        .hero-inner { position:relative;z-index:10;max-width:820px;margin:0 auto; }
        .chip {
          display:inline-flex;align-items:center;gap:8px;
          background:rgba(255,107,0,.12);border:1px solid rgba(255,107,0,.25);
          color:#FF8C00;font-size:12.5px;font-weight:700;
          padding:7px 18px;border-radius:99px;letter-spacing:1px;text-transform:uppercase;
          margin-bottom:22px;animation:up .5s ease both;
        }
        .chip-dot{width:7px;height:7px;border-radius:50%;background:#FF6B00;animation:blink 1.4s infinite;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
        .hero-h1 {
          font-family:'Syne',sans-serif;font-size:clamp(38px,5.8vw,66px);
          font-weight:900;line-height:1.06;letter-spacing:-1.5px;color:white;
          margin-bottom:20px;animation:up .55s ease .1s both;
        }
        .hero-h1 em {
          font-style:normal;
          background:linear-gradient(90deg,#FF6B00,#FFB347);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
        }
        .hero-p {
          color:rgba(255,255,255,.6);font-size:18px;line-height:1.72;
          max-width:600px;margin:0 auto 44px;animation:up .55s ease .18s both;
        }
        .hero-pills {
          display:flex;gap:12px;justify-content:center;flex-wrap:wrap;
          animation:up .55s ease .28s both;
        }
        .hp {
          display:flex;align-items:center;gap:10px;
          background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);
          border-radius:14px;padding:14px 20px;backdrop-filter:blur(10px);
          transition:all .3s;
        }
        .hp:hover{background:rgba(255,107,0,.1);border-color:rgba(255,107,0,.3);}
        .hp-num{font-family:'Syne',sans-serif;font-size:24px;font-weight:900;color:#FF8C00;}
        .hp-label{color:rgba(255,255,255,.5);font-size:12.5px;font-weight:500;}

        /* COMMONS */
        .sec{padding:88px 24px;}
        .wrap{max-width:1100px;margin:0 auto;}
        .tag {
          display:inline-block;background:rgba(255,107,0,.1);border:1px solid rgba(255,107,0,.18);
          color:var(--o);font-size:11.5px;font-weight:700;padding:5px 14px;border-radius:99px;
          letter-spacing:1.3px;text-transform:uppercase;margin-bottom:14px;
        }
        .tag.lt{background:rgba(255,107,0,.12);border-color:rgba(255,107,0,.25);color:#FF8C00;}
        .h2{font-family:'Syne',sans-serif;font-size:clamp(28px,3.8vw,46px);font-weight:800;line-height:1.1;letter-spacing:-1px;margin-bottom:12px;}
        .h2.dark{color:#0D0D0D;} .h2.white{color:white;} .h2 span{color:var(--o);}
        .sub{font-size:16.5px;line-height:1.72;max-width:540px;margin-bottom:48px;}
        .sub.gray{color:#6B7280;} .sub.muted{color:rgba(255,255,255,.55);}
        .center{text-align:center;} .center .sub{margin-left:auto;margin-right:auto;}

        /* STORY */
        .story-sec{background:var(--warm);}
        .story-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;}
        @media(max-width:860px){.story-grid{grid-template-columns:1fr;gap:40px;}}
        .story-visual {
          background:linear-gradient(145deg,#1a0800,#0D0D0D);
          border-radius:28px;padding:36px;
          box-shadow:0 32px 72px rgba(0,0,0,.22);position:relative;overflow:hidden;
        }
        .sv-bg{position:absolute;border-radius:50%;background:rgba(255,107,0,.07);}
        .sv-head{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:white;margin-bottom:24px;position:relative;z-index:1;}
        .sv-stat{
          background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);
          border-radius:14px;padding:18px 20px;margin-bottom:10px;position:relative;z-index:1;
          display:flex;align-items:center;gap:14px;transition:all .3s;
        }
        .sv-stat:hover{background:rgba(255,107,0,.07);border-color:rgba(255,107,0,.2);}
        .sv-stat-icon{width:46px;height:46px;border-radius:13px;background:rgba(255,107,0,.15);display:flex;align-items:center;justify-content:center;font-size:21px;flex-shrink:0;}
        .sv-stat-num{font-family:'Syne',sans-serif;font-size:26px;font-weight:900;color:#FF8C00;line-height:1;}
        .sv-stat-label{color:rgba(255,255,255,.45);font-size:12.5px;font-weight:500;margin-top:2px;}
        .sv-quote{
          background:rgba(255,107,0,.08);border:1px solid rgba(255,107,0,.18);
          border-radius:14px;padding:18px 20px;margin-top:12px;position:relative;z-index:1;
          color:rgba(255,255,255,.65);font-size:14px;line-height:1.65;font-style:italic;
        }
        .sv-quote-author{color:#FF8C00;font-weight:700;font-style:normal;font-size:12.5px;margin-top:8px;}

        .story-text .tag{margin-bottom:14px;}
        .story-p{color:#4B5563;font-size:15.5px;line-height:1.78;margin-bottom:18px;}
        .story-highlight {
          background:linear-gradient(135deg,rgba(255,107,0,.07),rgba(255,140,0,.04));
          border-left:4px solid var(--o);border-radius:0 14px 14px 0;
          padding:16px 20px;margin:24px 0;
          color:#374151;font-size:15px;line-height:1.65;font-style:italic;
          font-weight:500;
        }

        /* MISSION / VISION / VALUES */
        .mvv-sec{background:#0D0D0D;}
        .mvv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        @media(max-width:768px){.mvv-grid{grid-template-columns:1fr;}}
        .mvv-card{
          background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
          border-radius:24px;padding:36px 28px;transition:all .3s;
        }
        .mvv-card:hover{background:rgba(255,107,0,.06);border-color:rgba(255,107,0,.22);transform:translateY(-5px);}
        .mvv-icon{font-size:44px;display:block;margin-bottom:18px;}
        .mvv-label{font-size:11.5px;font-weight:700;color:var(--o);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;}
        .mvv-title{font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:white;margin-bottom:12px;}
        .mvv-desc{color:rgba(255,255,255,.52);font-size:14.5px;line-height:1.68;}

        /* WHY DIFFERENT */
        .diff-sec{background:white;}
        .diff-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;}
        @media(max-width:768px){.diff-grid{grid-template-columns:1fr;}}
        .diff-card{
          border:1.5px solid #F0EDE8;border-radius:22px;padding:32px 28px;
          transition:all .35s cubic-bezier(.16,1,.3,1);
        }
        .diff-card:hover{border-color:var(--o);transform:translateY(-6px);box-shadow:0 20px 50px rgba(255,107,0,.12);}
        .diff-icon-wrap{
          width:56px;height:56px;border-radius:16px;
          background:linear-gradient(135deg,#FFF2E8,#FFE0CC);
          display:flex;align-items:center;justify-content:center;font-size:26px;
          margin-bottom:18px;transition:all .3s;
        }
        .diff-card:hover .diff-icon-wrap{background:linear-gradient(135deg,#FF6B00,#FF8C00);}
        .diff-title{font-family:'Syne',sans-serif;font-size:19px;font-weight:700;color:#0D0D0D;margin-bottom:10px;}
        .diff-desc{color:#6B7280;font-size:14.5px;line-height:1.65;}
        .diff-vs{
          display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;
          margin-top:14px;padding:12px 14px;background:var(--warm);border-radius:12px;
        }
        .diff-vs-label{font-size:12.5px;font-weight:600;}
        .diff-vs-label.good{color:#16a34a;}
        .diff-vs-label.bad{color:#dc2626;}
        .diff-vs-divider{color:#9CA3AF;font-size:13px;font-weight:700;text-align:center;}

        /* TEAM / COMPANY */
        .company-sec{background:var(--warm);}
        .company-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}
        @media(max-width:900px){.company-grid{grid-template-columns:repeat(2,1fr);}}
        .company-card{
          background:white;border:1.5px solid #F0EDE8;border-radius:20px;
          padding:28px 20px;text-align:center;transition:all .3s;
        }
        .company-card:hover{border-color:var(--o);transform:translateY(-5px);box-shadow:0 14px 36px rgba(255,107,0,.1);}
        .cc-icon{font-size:40px;display:block;margin-bottom:14px;}
        .cc-title{font-family:'Syne',sans-serif;font-size:17px;font-weight:700;color:#0D0D0D;margin-bottom:6px;}
        .cc-desc{color:#9CA3AF;font-size:13px;line-height:1.55;}

        /* JOURNEY / TIMELINE */
        .journey-sec{background:#0D0D0D;}
        .journey-line{max-width:820px;margin:0 auto;position:relative;}
        .journey-line::before{
          content:'';position:absolute;left:50%;top:0;bottom:0;width:2px;transform:translateX(-50%);
          background:linear-gradient(180deg,#FF6B00 0%,#FFB347 50%,rgba(255,107,0,.2) 100%);
        }
        @media(max-width:700px){
          .journey-line::before{left:28px;transform:none;}
        }
        .jl-item{display:flex;gap:0;margin-bottom:40px;position:relative;}
        .jl-item:last-child{margin-bottom:0;}
        .jl-left,.jl-right{flex:1;padding:0 40px;}
        .jl-left{text-align:right;}
        .jl-right{text-align:left;}
        .jl-dot{
          width:52px;height:52px;border-radius:16px;flex-shrink:0;
          background:linear-gradient(135deg,#FF6B00,#FF8C00);
          display:flex;align-items:center;justify-content:center;font-size:22px;
          box-shadow:0 8px 24px rgba(255,107,0,.4);z-index:1;
          align-self:flex-start;margin-top:8px;
        }
        @media(max-width:700px){
          .jl-left{display:none;}
          .jl-item{padding-left:72px;}
          .jl-dot{position:absolute;left:0;top:8px;}
          .jl-right{padding:0;text-align:left;}
        }
        .jl-year{
          display:inline-block;background:rgba(255,107,0,.12);border:1px solid rgba(255,107,0,.2);
          color:#FF8C00;font-size:12px;font-weight:700;padding:4px 12px;border-radius:99px;
          letter-spacing:1px;margin-bottom:8px;
        }
        .jl-title{font-family:'Syne',sans-serif;font-size:19px;font-weight:700;color:white;margin-bottom:6px;}
        .jl-desc{color:rgba(255,255,255,.5);font-size:14px;line-height:1.62;}

        /* SOCIAL PROOF */
        .proof-sec{background:white;}
        .proof-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        @media(max-width:900px){.proof-grid{grid-template-columns:1fr;}}
        .proof-card{
          background:var(--warm);border:1.5px solid #F0EDE8;
          border-radius:22px;padding:32px 28px;transition:all .3s;
        }
        .proof-card:hover{border-color:rgba(255,107,0,.25);box-shadow:0 16px 40px rgba(255,107,0,.08);transform:translateY(-4px);}
        .proof-stars{font-size:15px;letter-spacing:2px;margin-bottom:14px;}
        .proof-quote{
          color:#374151;font-size:15px;line-height:1.72;margin-bottom:20px;font-style:italic;
          position:relative;padding-left:18px;
        }
        .proof-quote::before{content:'"';position:absolute;left:0;top:-4px;color:var(--o);font-size:30px;font-style:normal;font-weight:700;line-height:1;}
        .proof-author{display:flex;align-items:center;gap:12px;border-top:1px solid #F0EDE8;padding-top:16px;}
        .proof-av{
          width:44px;height:44px;border-radius:12px;flex-shrink:0;
          background:linear-gradient(135deg,#FF6B00,#FFB347);
          display:flex;align-items:center;justify-content:center;
          font-family:'Syne',sans-serif;font-weight:800;font-size:18px;color:white;
        }
        .proof-name{font-weight:700;font-size:15px;color:#0D0D0D;}
        .proof-city{font-size:13px;color:#9CA3AF;font-weight:500;}
        .proof-earn{margin-left:auto;font-family:'Syne',sans-serif;font-size:17px;font-weight:800;color:var(--o);}

        /* CTA */
        .cta-sec{
          background:linear-gradient(135deg,#FF6B00,#FF8C00,#FF6B00);background-size:200%;
          animation:grad 5s ease infinite;padding:96px 24px;text-align:center;
          position:relative;overflow:hidden;
        }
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
        <div className="hero-grid" />
        <div className="hero-glow" style={{ width: 800, height: 800, top: -350, left: "50%", transform: "translateX(-50%)" }} />
        <div className="hero-inner">
          <div className="chip"><span className="chip-dot" />🏪 Our Story</div>
          <h1 className="hero-h1">Ek Chhoti Soch Se<br /><em>Ek Bada Movement</em></h1>
          <p className="hero-p">
            Modinagar, Uttar Pradesh se shuru hua ek sapna — ki India ka har local seller
            online grow kar sake. Bina kisi ke mohtaaj hue. YourBaazar usi sapne ka naam hai.
          </p>
          <div className="hero-pills">
            {[
              { num: "2023", label: "Founded" },
              { num: "5,000+", label: "Active Sellers" },
              { num: "28+", label: "States" },
              { num: "₹0", label: "Seller Fee" },
            ].map((p, i) => (
              <div key={i} className="hp">
                <div><div className="hp-num">{p.num}</div><div className="hp-label">{p.label}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STORY ═══ */}
      <section className="sec story-sec">
        <div className="wrap">
          <div className="story-grid">
            <div>
              <div className="story-visual">
                <div className="sv-bg" style={{ width: 300, height: 300, top: -80, right: -60 }} />
                <div className="sv-bg" style={{ width: 200, height: 200, bottom: -50, left: -40 }} />
                <div className="sv-head">📊 Platform at a Glance</div>
                {[
                  { icon: "🏪", num: "5,000+", label: "Registered Sellers" },
                  { icon: "📦", num: "50,000+", label: "Products Listed" },
                  { icon: "🚚", num: "1,00,000+", label: "Orders Delivered" },
                  { icon: "⭐", num: "4.8 / 5", label: "Average Seller Rating" },
                ].map((s, i) => (
                  <div key={i} className="sv-stat">
                    <div className="sv-stat-icon">{s.icon}</div>
                    <div><div className="sv-stat-num">{s.num}</div><div className="sv-stat-label">{s.label}</div></div>
                  </div>
                ))}
                <div className="sv-quote">
                  "Humara goal sirf ek hai — India ke har chhote seller ko itna powerful banana ki woh kisi bade platform ke mohtaaj na ho."
                  <div className="sv-quote-author">— YourBaazar Team, Modinagar UP</div>
                </div>
              </div>
            </div>

            <div className="story-text">
              <div className="tag">Humari Kahani</div>
              <h2 className="h2 dark">Kahan Se Shuru Hua<br /><span>YourBaazar?</span></h2>
              <p className="story-p">
                Baat hai 2023 ki. Modinagar ke ek chote bazaar mein ek dukandaar apna hisaab-kitaab kar raha tha.
                Mahine bhar ki mehnat, lekin sirf utne hi customers — jo walk-in karte the. Baaki India tak
                pahunchne ka koi raasta nahi tha uske paas.
              </p>
              <div className="story-highlight">
                "Amazon mushkil hai, Flipkart samajh nahi aata — koi aise platform nahi hai jo humari language mein
                baat kare, humari problems samjhe."
              </div>
              <p className="story-p">
                Yahi sochkeh YourBaazar ka idea aaya. Ek aise platform ki zaroorat thi jo small sellers ke liye,
                small sellers ki bhasha mein banaya gaya ho. Jahan entry free ho, process simple ho, aur support
                real ho.
              </p>
              <p className="story-p">
                Aaj YourBaazar pe 5,000 se zyada sellers hain — Modinagar se Mumbai, Meerut se Mysore.
                Har ek ki apni kahani hai, aur hum unhe aage badhne ka mauka de rahe hain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ MISSION / VISION / VALUES ═══ */}
      <section className="sec mvv-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag lt">What We Stand For</div>
            <h2 className="h2 white" style={{ marginBottom: 48 }}>Mission, Vision<br /><span>Aur Core Values</span></h2>
          </div>
          <div className="mvv-grid">
            {[
              {
                icon: "🎯",
                label: "Our Mission",
                title: "Har Seller Ko Online Laana",
                desc: "India ke 6 crore se zyada small businesses mein se sirf 10% online hain. Humara mission hai baaki 90% ko digital banana — zero investment, zero friction ke saath.",
              },
              {
                icon: "🔭",
                label: "Our Vision",
                title: "India Ka Sabse Seller-Friendly Platform",
                desc: "Ek aisa marketplace banana jahan sellers ka growth pehle aaye. Jahan technology, support, aur transparency milkar ek aise ecosystem banaye jo genuinely kaam aaye.",
              },
              {
                icon: "💎",
                label: "Core Values",
                title: "Transparency. Trust. Growth.",
                desc: "Koi hidden charge nahi. Koi false promise nahi. Jo bolte hain woh karte hain. Seller ki growth humari growth hai — yahi hamara core belief hai.",
              },
            ].map((m, i) => (
              <div key={i} className="mvv-card">
                <span className="mvv-icon">{m.icon}</span>
                <div className="mvv-label">{m.label}</div>
                <div className="mvv-title">{m.title}</div>
                <div className="mvv-desc">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY DIFFERENT ═══ */}
      <section className="sec diff-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Why YourBaazar?</div>
            <h2 className="h2 dark">Doosre Platforms Se<br /><span>Kya Alag Hai Hamara?</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 52px" }}>
              Hum sirf ek aur marketplace nahi hain. Yahan genuinely sellers ka saath diya jaata hai.
            </p>
          </div>
          <div className="diff-grid">
            {[
              {
                icon: "💸", title: "Zero Entry Barrier",
                desc: "Amazon aur Flipkart pe registration fees, complicated approval, aur high commissions hain. YourBaazar pe zero fee, simple onboarding, aur seller-first approach.",
                good: "YourBaazar: ₹0 forever", bad: "Others: Hidden fees & charges",
              },
              {
                icon: "⚡", title: "24-Hour Product Approval",
                desc: "Bade platforms pe products weeks tak pending rehte hain. Humare paas dedicated review team hai jo 24 ghante mein aapka product live karta hai.",
                good: "YourBaazar: 24 hrs approval", bad: "Others: Days to weeks wait",
              },
              {
                icon: "🤝", title: "Real Human Support",
                desc: "Chatbot nahi, tickets nahi — real seller support team jo aapki bhasha samjhe aur actually help kare. +91-9758464721 pe direct call karo.",
                good: "YourBaazar: Direct human support", bad: "Others: Bots & ticket queues",
              },
              {
                icon: "📅", title: "Weekly Guaranteed Payments",
                desc: "Kuch platforms mein payout 15–30 din mein aata hai. Hum har Monday seedha bank transfer karte hain — no delay, no excuse.",
                good: "YourBaazar: Every Monday payout", bad: "Others: 15–30 day cycles",
              },
            ].map((d, i) => (
              <div key={i} className="diff-card">
                <div className="diff-icon-wrap">{d.icon}</div>
                <div className="diff-title">{d.title}</div>
                <div className="diff-desc">{d.desc}</div>
                <div className="diff-vs">
                  <span className="diff-vs-label good">✅ {d.good}</span>
                  <span className="diff-vs-divider">vs</span>
                  <span className="diff-vs-label bad">❌ {d.bad}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COMPANY INFO ═══ */}
      <section className="sec company-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">The Platform</div>
            <h2 className="h2 dark">YourBaazar<br /><span>Ek Complete Ecosystem</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 52px" }}>
              Sirf ek website nahi — ek poora system jo aapke business ko grow karne mein genuinely help karta hai.
            </p>
          </div>
          <div className="company-grid">
            {[
              { icon: "🏪", title: "Seller Platform", desc: "Complete dashboard — products, orders, payments, analytics sab ek jagah" },
              { icon: "📱", title: "Mobile App", desc: "Android & iOS — chalte firte apna business manage karo" },
              { icon: "🚚", title: "Logistics Network", desc: "Pan India delivery, trusted courier partners, real-time tracking" },
              { icon: "💳", title: "Payment Gateway", desc: "UPI, cards, COD — secure aur fast payment processing" },
              { icon: "📊", title: "Analytics Suite", desc: "Sales data, customer insights, top products — data-driven decisions karo" },
              { icon: "🛡️", title: "Seller Protection", desc: "Fraud protection, dispute resolution, aur fair returns policy" },
              { icon: "📞", title: "Support Team", desc: "Real humans, real help — Modinagar UP based seller support" },
              { icon: "🎓", title: "Seller Education", desc: "Tips, guidelines, aur best practices — aapko expert banana hai humara goal" },
            ].map((c, i) => (
              <div key={i} className="company-card">
                <span className="cc-icon">{c.icon}</span>
                <div className="cc-title">{c.title}</div>
                <div className="cc-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ JOURNEY ═══ */}
      <section className="sec journey-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag lt">Our Journey</div>
            <h2 className="h2 white" style={{ marginBottom: 56 }}>Jahan Se Chale,<br /><span>Kahan Tak Pahunche</span></h2>
          </div>
          <div className="journey-line">
            {[
              { year: "Early 2023", title: "Idea Ka Janam", desc: "Modinagar ke local market mein sellers ki problems ko personally dekhkeh YourBaazar ka concept develop hua. Mission clear tha — small sellers ko online power dena." },
              { year: "Mid 2023", title: "Platform Development", desc: "Team ne seller-first features build kiye — simple onboarding, quick approval, transparent payments. Har feature real seller feedback pe based tha." },
              { year: "Late 2023", title: "First 100 Sellers", desc: "UP aur NCR se pehle 100 sellers ne join kiya. Feedback liya, improvements kiye, aur platform ko aur better banaya. Yeh ek milestone tha." },
              { year: "2024", title: "Pan India Expansion", desc: "28+ states mein delivery network expand hua. Seller base 1,000 cross kar gaya. Mobile app launch. Weekly payment system fully operational." },
              { year: "2025", title: "5,000+ Sellers Strong", desc: "Platform pe 5,000 se zyada active sellers. 50,000+ products. 1 lakh+ orders delivered. YourBaazar ek trusted name ban gaya India ke sellers mein." },
              { year: "2026 & Beyond", title: "Aur Bada Sapna", desc: "Target hai 50,000 sellers, 10 lakh+ products, aur India ka most seller-friendly marketplace banna. Journey abhi bhi chal rahi hai — aur aap bhi iska hissa ban sakte ho." },
            ].map((j, i) => (
              <div key={i} className="jl-item">
                {i % 2 === 0 ? (
                  <>
                    <div className="jl-left">
                      <span className="jl-year">{j.year}</span>
                      <div className="jl-title">{j.title}</div>
                      <div className="jl-desc">{j.desc}</div>
                    </div>
                    <div className="jl-dot">{'🚀📦⚡🌍💪🔭'[i]}</div>
                    <div className="jl-right" />
                  </>
                ) : (
                  <>
                    <div className="jl-left" />
                    <div className="jl-dot">{'🚀📦⚡🌍💪🔭'[i]}</div>
                    <div className="jl-right">
                      <span className="jl-year">{j.year}</span>
                      <div className="jl-title">{j.title}</div>
                      <div className="jl-desc">{j.desc}</div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="sec proof-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Sellers Ke Alfaaz</div>
            <h2 className="h2 dark">Jo Humare Saath Hain,<br /><span>Woh Kya Kehte Hain</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 52px" }}>
              Hamare sellers ki growth hi humari asli success story hai.
            </p>
          </div>
          <div className="proof-grid">
            {[
              { stars: "⭐⭐⭐⭐⭐", quote: "YourBaazar ne meri zindagi badal di. Ghar se kapde bechti thi, ab poore India mein orders aate hain. Team itni helpful hai ki koi bhi problem turant solve ho jaati hai.", name: "Sunita Agarwal", city: "Hapur, UP", init: "S", earn: "₹31K/mo" },
              { stars: "⭐⭐⭐⭐⭐", quote: "Maine pehle Amazon try kiya — process itna complicated tha ki chhod diya. YourBaazar pe 10 minute mein register kar liya aur 4 din mein pehla order aa gaya. Seriously magic hai.", name: "Rahul Verma", city: "Meerut, UP", init: "R", earn: "₹54K/mo" },
              { stars: "⭐⭐⭐⭐⭐", quote: "Support team ki baat karo toh sirf ek call mein sab clear ho jaata hai. Payment time pe aati hai, products jaldi approve hote hain. Itna simple platform pehle kabhi nahi dekha tha.", name: "Priya Sharma", city: "Delhi NCR", init: "P", earn: "₹47K/mo" },
            ].map((t, i) => (
              <div key={i} className="proof-card">
                <div className="proof-stars">{t.stars}</div>
                <p className="proof-quote">{t.quote}</p>
                <div className="proof-author">
                  <div className="proof-av">{t.init}</div>
                  <div><div className="proof-name">{t.name}</div><div className="proof-city">📍 {t.city}</div></div>
                  <div className="proof-earn">{t.earn}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="cta-sec">
        <div className="cta-orb" style={{ width: 500, height: 500, top: -150, right: -100 }} />
        <div className="cta-orb" style={{ width: 300, height: 300, bottom: -100, left: -50 }} />
        <h2 className="cta-h2">Is Movement Ka<br />Hissa Bano! 🚀</h2>
        <p className="cta-p">Hazaaron sellers pehle se grow kar rahe hain. Aapka number kab aayega?</p>
        <div className="cta-btns">
          <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" className="btn-w">🚀 Abhi Seller Bano — Free</Link>
          <Link href="/contact" className="btn-g">Baat Karo Hamare Saath →</Link>
        </div>
        <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13.5, marginTop: 20, position: "relative", zIndex: 1 }}>
          📍 Modinagar, Uttar Pradesh &nbsp;|&nbsp; 📞 +91-9758464721 &nbsp;|&nbsp; ✉️ sellersupport@yourbaazarseller.com
        </p>
      </section>
    </main>
  );
}