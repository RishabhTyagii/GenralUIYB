"use client";
import { useState } from "react";
import Link from "next/link";

// NOTE: metadata is in app/contact/metadata.ts (cannot export from client component)

function ContactJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://yourbaazar.com/seller/contact/#webpage",
        url: "https://yourbaazar.com/seller/contact/",
        name: "Seller Bano Free Mein | Contact YourBaazar",
        description: "YourBaazar se contact karo ya free mein seller register karo.",
        inLanguage: "en-IN",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://yourbaazar.com/seller/" },
            { "@type": "ListItem", position: 2, name: "Contact", item: "https://yourbaazar.com/seller/contact/" },
          ],
        },
      },
      {
        "@type": "LocalBusiness",
        name: "YourBaazar Seller Support",
        url: "https://yourbaazar.com",
        telephone: "+91-9758464721",
        email: "sellersupport@yourbaazarseller.com",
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
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "YourBaazar pe seller kaise bante hain?", acceptedAnswer: { "@type": "Answer", text: "yourbaazar.com/seller pe jaao, free register karo, GST aur bank details submit karo. 24 ghante mein product approve hota hai." } },
          { "@type": "Question", name: "YourBaazar ka contact number kya hai?", acceptedAnswer: { "@type": "Answer", text: "YourBaazar seller support number: +91-9758464721. Monday to Saturday, 10 AM se 6 PM tak." } },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", business: "", city: "", category: "", monthly: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.business || !form.city) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <main style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0D0D0D", overflowX: "hidden" }}>
      <ContactJsonLd />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        :root{--o:#FF6B00;--o2:#FF8C00;--dark:#0D0D0D;--warm:#FFFBF7;}

        /* HERO */
        .hero{background:linear-gradient(160deg,#0D0D0D 0%,#1a0800 55%,#0D0D0D 100%);padding:88px 24px 80px;position:relative;overflow:hidden;}
        .hero-mesh{position:absolute;inset:0;background-image:linear-gradient(rgba(255,107,0,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,0,.055) 1px,transparent 1px);background-size:52px 52px;mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 35%,transparent 80%);}
        .hero-orb{position:absolute;border-radius:50%;background:radial-gradient(ellipse,rgba(255,107,0,.18) 0%,transparent 65%);}
        .hero-inner{position:relative;z-index:10;max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
        @media(max-width:900px){.hero-inner{grid-template-columns:1fr;gap:48px;}}

        .chip{display:inline-flex;align-items:center;gap:8px;background:rgba(255,107,0,.12);border:1px solid rgba(255,107,0,.25);color:#FF8C00;font-size:12.5px;font-weight:700;padding:7px 18px;border-radius:99px;letter-spacing:1px;text-transform:uppercase;margin-bottom:22px;animation:up .5s ease both;}
        .chip-dot{width:7px;height:7px;border-radius:50%;background:#FF6B00;animation:blink 1.4s infinite;}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
        .hero-h1{font-family:'Syne',sans-serif;font-size:clamp(36px,4.5vw,58px);font-weight:900;line-height:1.06;letter-spacing:-1.5px;color:white;margin-bottom:18px;animation:up .55s ease .1s both;}
        .hero-h1 em{font-style:normal;background:linear-gradient(90deg,#FF6B00,#FFB347);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .hero-p{color:rgba(255,255,255,.62);font-size:17px;line-height:1.72;margin-bottom:32px;animation:up .55s ease .18s both;}
        .hero-benefits{display:flex;flex-direction:column;gap:12px;animation:up .55s ease .26s both;}
        .hb-item{display:flex;align-items:center;gap:12px;color:rgba(255,255,255,.8);font-size:15px;font-weight:500;}
        .hb-icon{width:34px;height:34px;border-radius:10px;background:rgba(255,107,0,.15);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
        .hero-contact-strip{margin-top:32px;padding-top:24px;border-top:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:10px;animation:up .55s ease .34s both;}
        .hcs-item{display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.55);font-size:14px;}

        /* FORM CARD */
        .form-card{background:white;border-radius:28px;padding:40px 36px;box-shadow:0 40px 80px rgba(0,0,0,.25);animation:up .6s ease .2s both;position:relative;z-index:1;}
        @media(max-width:500px){.form-card{padding:28px 22px;}}
        .form-header{margin-bottom:28px;}
        .form-title{font-family:'Syne',sans-serif;font-size:24px;font-weight:800;color:#0D0D0D;margin-bottom:6px;}
        .form-sub{color:#6B7280;font-size:14.5px;line-height:1.6;}
        .form-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(34,197,94,.08);border:1px solid rgba(34,197,94,.2);color:#16a34a;font-size:12px;font-weight:700;padding:5px 12px;border-radius:99px;margin-bottom:14px;}
        .form-group{margin-bottom:18px;}
        .form-label{display:block;font-size:13px;font-weight:700;color:#374151;margin-bottom:7px;letter-spacing:.3px;}
        .form-label span{color:var(--o);}
        .form-input{
          width:100%;padding:14px 16px;border-radius:12px;
          border:1.5px solid #E5E7EB;font-size:15px;
          font-family:'Plus Jakarta Sans',sans-serif;
          color:#0D0D0D;background:#FAFAFA;
          transition:all .25s;outline:none;box-sizing:border-box;
        }
        .form-input:focus{border-color:var(--o);background:white;box-shadow:0 0 0 4px rgba(255,107,0,.08);}
        .form-input::placeholder{color:#9CA3AF;}
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
        @media(max-width:500px){.form-row{grid-template-columns:1fr;}}
        select.form-input{cursor:pointer;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236B7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:12px;background-color:#FAFAFA;padding-right:36px;}
        .submit-btn{
          width:100%;padding:17px;border-radius:14px;
          background:linear-gradient(135deg,#FF6B00,#FF8C00);
          color:white;font-family:'Syne',sans-serif;font-weight:800;font-size:17px;
          border:none;cursor:pointer;
          box-shadow:0 8px 28px rgba(255,107,0,.38);
          transition:all .3s;display:flex;align-items:center;justify-content:center;gap:10px;
        }
        .submit-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 14px 36px rgba(255,107,0,.48);}
        .submit-btn:disabled{opacity:.75;cursor:not-allowed;}
        .form-disclaimer{text-align:center;margin-top:12px;color:#9CA3AF;font-size:12.5px;line-height:1.5;}

        /* LOADING */
        .spinner{width:20px;height:20px;border:2.5px solid rgba(255,255,255,.3);border-top-color:white;border-radius:50%;animation:spin .7s linear infinite;flex-shrink:0;}
        @keyframes spin{to{transform:rotate(360deg)}}

        /* SUCCESS */
        .success-card{text-align:center;padding:20px 0;}
        .success-icon{width:80px;height:80px;border-radius:22px;background:rgba(34,197,94,.1);border:2px solid rgba(34,197,94,.2);display:flex;align-items:center;justify-content:center;font-size:36px;margin:0 auto 20px;}
        .success-title{font-family:'Syne',sans-serif;font-size:24px;font-weight:800;color:#0D0D0D;margin-bottom:10px;}
        .success-sub{color:#6B7280;font-size:15px;line-height:1.65;margin-bottom:24px;}
        .success-steps{background:var(--warm);border-radius:14px;padding:18px 20px;text-align:left;margin-bottom:20px;}
        .ss-item{display:flex;gap:10px;align-items:center;padding:8px 0;font-size:14px;color:#374151;border-bottom:1px solid #F0EDE8;}
        .ss-item:last-child{border-bottom:none;}

        /* WHY JOIN */
        .why-sec{background:var(--warm);padding:88px 24px;}
        .wrap{max-width:1100px;margin:0 auto;}
        .tag{display:inline-block;background:rgba(255,107,0,.1);border:1px solid rgba(255,107,0,.18);color:var(--o);font-size:11.5px;font-weight:700;padding:5px 14px;border-radius:99px;letter-spacing:1.3px;text-transform:uppercase;margin-bottom:14px;}
        .h2{font-family:'Syne',sans-serif;font-size:clamp(28px,3.8vw,46px);font-weight:800;line-height:1.1;letter-spacing:-1px;margin-bottom:12px;}
        .h2.dark{color:#0D0D0D;}.h2 span{color:var(--o);}
        .sub{font-size:16.5px;line-height:1.72;max-width:540px;margin-bottom:48px;}
        .sub.gray{color:#6B7280;}
        .center{text-align:center;}.center .sub{margin-left:auto;margin-right:auto;}
        .why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        @media(max-width:768px){.why-grid{grid-template-columns:1fr;}}
        .why-card{background:white;border:1.5px solid #F0EDE8;border-radius:22px;padding:30px 24px;transition:all .3s;}
        .why-card:hover{border-color:var(--o);transform:translateY(-5px);box-shadow:0 14px 36px rgba(255,107,0,.1);}
        .why-icon-wrap{width:54px;height:54px;border-radius:15px;background:linear-gradient(135deg,#FFF2E8,#FFE0CC);display:flex;align-items:center;justify-content:center;font-size:25px;margin-bottom:16px;transition:all .3s;}
        .why-card:hover .why-icon-wrap{background:linear-gradient(135deg,#FF6B00,#FF8C00);}
        .why-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:700;color:#0D0D0D;margin-bottom:8px;}
        .why-desc{color:#6B7280;font-size:14px;line-height:1.62;}
        .why-num{font-family:'Syne',sans-serif;font-size:28px;font-weight:900;color:var(--o);margin-top:12px;}

        /* CONTACT INFO */
        .contact-info-sec{background:#0D0D0D;padding:88px 24px;}
        .ci-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}
        @media(max-width:768px){.ci-grid{grid-template-columns:1fr;}}
        .ci-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:32px 26px;transition:all .3s;text-align:center;}
        .ci-card:hover{background:rgba(255,107,0,.06);border-color:rgba(255,107,0,.22);transform:translateY(-5px);}
        .ci-icon{font-size:42px;display:block;margin-bottom:16px;}
        .ci-label{font-size:11.5px;font-weight:700;color:var(--o);letter-spacing:1.3px;text-transform:uppercase;margin-bottom:8px;}
        .ci-title{font-family:'Syne',sans-serif;font-size:22px;font-weight:700;color:white;margin-bottom:6px;}
        .ci-desc{color:rgba(255,255,255,.5);font-size:14px;line-height:1.6;}
        .ci-link{display:inline-flex;align-items:center;gap:6px;margin-top:16px;color:#FF8C00;font-weight:700;font-size:14px;text-decoration:none;background:rgba(255,107,0,.1);border:1px solid rgba(255,107,0,.2);padding:9px 18px;border-radius:10px;transition:all .25s;}
        .ci-link:hover{background:rgba(255,107,0,.18);}

        /* TRUST */
        .trust-sec{background:white;padding:88px 24px;}
        .trust-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
        @media(max-width:900px){.trust-grid{grid-template-columns:repeat(2,1fr);}}
        .trust-card{background:var(--warm);border:1.5px solid #F0EDE8;border-radius:20px;padding:28px 20px;text-align:center;transition:all .3s;}
        .trust-card:hover{border-color:var(--o);transform:translateY(-4px);box-shadow:0 10px 30px rgba(255,107,0,.08);}
        .tc-icon{font-size:38px;display:block;margin-bottom:12px;}
        .tc-num{font-family:'Syne',sans-serif;font-size:36px;font-weight:900;color:var(--o);line-height:1;margin-bottom:5px;}
        .tc-label{color:#6B7280;font-size:13.5px;font-weight:500;}

        @keyframes up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      {/* ═══ HERO + FORM ═══ */}
      <section className="hero">
        <div className="hero-mesh" />
        <div className="hero-orb" style={{ width: 700, height: 700, top: -250, left: -150 }} />
        <div className="hero-orb" style={{ width: 500, height: 500, bottom: -200, right: -100 }} />

        <div className="hero-inner">
          {/* Left — Content */}
          <div>
            <div className="chip"><span className="chip-dot" />🚀 Start Selling</div>
            <h1 className="hero-h1">
              Aaj Seller Bano —<br />
              <em>Kal Se Orders</em><br />
              Aane Lagte Hain
            </h1>
            <p className="hero-p">
              10 minute registration, 24 hour product approval, aur Monday ko
              direct bank mein paise. Itna simple hai YourBaazar pe selling.
            </p>

            <div className="hero-benefits">
              {[
                { icon: "🎉", text: "Registration 100% Free — Koi charge nahi" },
                { icon: "⚡", text: "Product 24 ghante mein live ho jaata hai" },
                { icon: "💰", text: "Weekly direct bank settlement — har Monday" },
                { icon: "📦", text: "Pan India delivery — 28+ states, 19,000+ pincodes" },
                { icon: "🤝", text: "Real human support — +91-9758464721" },
                { icon: "📱", text: "Mobile app se sab manage karo on-the-go" },
              ].map((b, i) => (
                <div key={i} className="hb-item">
                  <div className="hb-icon">{b.icon}</div>
                  {b.text}
                </div>
              ))}
            </div>

            <div className="hero-contact-strip">
              <div className="hcs-item">📍 Modinagar, Uttar Pradesh, India</div>
              <div className="hcs-item">📞 +91-9758464721 (Mon–Sat, 10 AM–6 PM)</div>
              <div className="hcs-item">✉️ sellersupport@yourbaazarseller.com</div>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            <div className="form-card">
              {!submitted ? (
                <>
                  <div className="form-header">
                    <div className="form-badge">✅ Free Registration — Takes 2 minutes</div>
                    <div className="form-title">Seller Registration Form</div>
                    <div className="form-sub">
                      Yeh form bhar ke start karo ya directly{" "}
                      <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" style={{ color: "var(--o)", fontWeight: 700, textDecoration: "none" }}>
                        seller portal
                      </Link>{" "}
                      pe register karo.
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Aapka Naam <span>*</span></label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number <span>*</span></label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" className="form-input" type="tel" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Business / Dukan Ka Naam <span>*</span></label>
                    <input name="business" value={form.business} onChange={handleChange} placeholder="e.g. Sharma Garments, Priya Fashion" className="form-input" />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">City / Sheher <span>*</span></label>
                      <input name="city" value={form.city} onChange={handleChange} placeholder="e.g. Modinagar, Delhi" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Product Category</label>
                      <select name="category" value={form.category} onChange={handleChange} className="form-input">
                        <option value="">Select category</option>
                        <option>Clothing & Fashion</option>
                        <option>Beauty & Skincare</option>
                        <option>Home & Kitchen</option>
                        <option>Electronics</option>
                        <option>Toys & Kids</option>
                        <option>Organic & Health</option>
                        <option>Handicrafts</option>
                        <option>Footwear</option>
                        <option>Food & Grocery</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Expected Monthly Sales Volume</label>
                    <select name="monthly" value={form.monthly} onChange={handleChange} className="form-input">
                      <option value="">Select range</option>
                      <option>₹0 – ₹10,000 (Just starting)</option>
                      <option>₹10,000 – ₹50,000</option>
                      <option>₹50,000 – ₹1,00,000</option>
                      <option>₹1,00,000+ (Established seller)</option>
                    </select>
                  </div>

                  <button
                    className="submit-btn"
                    onClick={handleSubmit}
                    disabled={loading || !form.name || !form.phone || !form.business || !form.city}
                  >
                    {loading ? (
                      <><div className="spinner" /> Processing...</>
                    ) : (
                      <>🚀 Seller Bano — Bilkul Free</>
                    )}
                  </button>

                  <p className="form-disclaimer">
                    🔒 Aapki details safe hain. Koi spam nahi. Direct{" "}
                    <Link href="https://yourbaazar.com/seller/seller/register/" target="_blank" style={{ color: "var(--o)", fontWeight: 600, textDecoration: "none" }}>
                      portal pe register
                    </Link>{" "}
                    karna bhi possible hai.
                  </p>
                </>
              ) : (
                <div className="success-card">
                  <div className="success-icon">🎉</div>
                  <div className="success-title">Badhai Ho, {form.name.split(" ")[0]}!</div>
                  <div className="success-sub">
                    Aapki request mil gayi. Humari team aapko <strong>{form.phone}</strong> pe
                    jald hi contact karegi. Abhi direct register kar sakte ho:
                  </div>
                  <div className="success-steps">
                    <div className="ss-item">✅ Form submitted successfully</div>
                    <div className="ss-item">📞 Team 24 hours mein call karegi</div>
                    <div className="ss-item">🚀 Ya abhi directly portal pe register karo</div>
                  </div>
                  <Link
                    href="https://yourbaazar.com/seller/seller/register/"
                    target="_blank"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 8,
                      padding: "15px 28px", borderRadius: 13,
                      background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
                      color: "white", fontWeight: 800, fontSize: 16, textDecoration: "none",
                      boxShadow: "0 8px 24px rgba(255,107,0,.35)", transition: "all .3s"
                    }}
                  >
                    🚀 Portal Pe Register Karo →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WHY JOIN ═══ */}
      <section className="why-sec">
        <div className="wrap">
          <div className="center">
            <div className="tag">Why YourBaazar</div>
            <h2 className="h2 dark">Aaj Hi Kyun Join Karna Chahiye?<br /><span>6 Strong Reasons</span></h2>
            <p className="sub gray" style={{ margin: "0 auto 52px" }}>
              Har din aap delay karte ho, utna revenue miss ho raha hai.
            </p>
          </div>
          <div className="why-grid">
            {[
              { icon: "💸", title: "Zero Cost to Start", desc: "Koi registration fee, koi monthly subscription, koi setup charge nahi. Pure ₹0 mein apna online store shuru karo.", num: "₹0 Investment" },
              { icon: "⚡", title: "Go Live in 24 Hours", desc: "Register karo, products upload karo — 24 ghante mein aapka product live aur 48 ghante mein pehla order possible.", num: "< 48 hrs" },
              { icon: "🌍", title: "Reach Crore Customers", desc: "Apne city se nikal ke poore India ke customers tak pahuncho. 28+ states, 19,000+ pin codes mein delivery.", num: "Pan India" },
              { icon: "💰", title: "Never Miss a Payment", desc: "Har Friday ka settlement Har Monday ko bank mein. Guaranteed. Transparent. No excuses.", num: "Every Monday" },
              { icon: "📊", title: "Grow With Data", desc: "Real-time analytics — kaunse products sell ho rahe hain, kahan se customers aa rahe hain — sab dekho aur smart decisions lo.", num: "Real-time" },
              { icon: "🤝", title: "Always Have Support", desc: "Ek real person har problem ke liye available hai. Call karo, mail karo — support team genuinely help karti hai.", num: "24/7 Support" },
            ].map((w, i) => (
              <div key={i} className="why-card">
                <div className="why-icon-wrap">{w.icon}</div>
                <div className="why-title">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
                <div className="why-num">{w.num}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT INFO ═══ */}
      <section className="contact-info-sec">
        <div className="wrap">
          <div className="center" style={{ marginBottom: 52 }}>
            <div className="tag" style={{ background: "rgba(255,107,0,.12)", borderColor: "rgba(255,107,0,.25)", color: "#FF8C00" }}>
              Hamare Saath Connect Karo
            </div>
            <h2 className="h2" style={{ color: "white", marginBottom: 12 }}>
              Koi Bhi Sawaal Ho —<br />
              <span>Hum Yahaan Hain</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,.55)", fontSize: 16.5, lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
              Seller support se lekar technical help tak — ek call ya mail ki doori pe hain hum.
            </p>
          </div>
          <div className="ci-grid">
            {[
              {
                icon: "📞",
                label: "Phone Support",
                title: "+91-9758464721",
                desc: "Monday to Saturday, 10 AM – 6 PM. Seedha ek real insaan se baat karo.",
                linkHref: "tel:+919758464721",
                linkText: "Call Karo Abhi",
              },
              {
                icon: "✉️",
                label: "Email Support",
                title: "Seller Support",
                desc: "sellersupport@yourbaazarseller.com — 24 hours mein reply guaranteed.",
                linkHref: "mailto:sellersupport@yourbaazarseller.com",
                linkText: "Email Bhejo",
              },
              {
                icon: "📍",
                label: "Office Location",
                title: "Modinagar, UP",
                desc: "Modinagar, Uttar Pradesh, India. Walk-in by appointment.",
                linkHref: "https://yourbaazar.com/contact_us/",
                linkText: "Contact Us Page",
              },
            ].map((c, i) => (
              <div key={i} className="ci-card">
                <span className="ci-icon">{c.icon}</span>
                <div className="ci-label">{c.label}</div>
                <div className="ci-title">{c.title}</div>
                <div className="ci-desc">{c.desc}</div>
                <a href={c.linkHref} target="_blank" className="ci-link">{c.linkText} →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TRUST NUMBERS ═══ */}
      <section className="trust-sec">
        <div className="wrap">
          <div className="center" style={{ marginBottom: 52 }}>
            <div className="tag">Our Numbers</div>
            <h2 className="h2 dark">Platform Pe Bharosa<br /><span>Numbers Se Dikhta Hai</span></h2>
          </div>
          <div className="trust-grid">
            {[
              { icon: "🏪", num: "5,000+", label: "Registered Sellers" },
              { icon: "📦", num: "50,000+", label: "Products Live" },
              { icon: "🚚", num: "1,00,000+", label: "Orders Delivered" },
              { icon: "⭐", num: "4.8/5", label: "Seller Satisfaction" },
            ].map((t, i) => (
              <div key={i} className="trust-card">
                <span className="tc-icon">{t.icon}</span>
                <div className="tc-num">{t.num}</div>
                <div className="tc-label">{t.label}</div>
              </div>
            ))}
          </div>

          {/* Final CTA row */}
          <div style={{ textAlign: "center", marginTop: 56, padding: "40px 24px", background: "linear-gradient(135deg,rgba(255,107,0,.06),rgba(255,140,0,.03))", borderRadius: 24, border: "1.5px solid rgba(255,107,0,.15)" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(22px,3vw,34px)", fontWeight: 900, color: "#0D0D0D", marginBottom: 10 }}>
              Abhi Shuru Karo — <span style={{ color: "var(--o)" }}>Kal Ki Zaroorat Nahi! 🚀</span>
            </div>
            <p style={{ color: "#6B7280", fontSize: 16, marginBottom: 28 }}>
              Har din delay = har din ka revenue miss. Register karo aur 48 ghante mein pehla order lo.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="https://yourbaazar.com/seller/seller/register/"
                target="_blank"
                style={{ padding: "16px 36px", borderRadius: 14, background: "linear-gradient(135deg,#FF6B00,#FF8C00)", color: "white", fontWeight: 800, fontSize: 16, textDecoration: "none", boxShadow: "0 8px 28px rgba(255,107,0,.35)", display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                🚀 Seller Portal Pe Register Karo
              </Link>
              <a
                href="tel:+919758464721"
                style={{ padding: "15px 28px", borderRadius: 14, border: "2px solid rgba(255,107,0,.3)", color: "var(--o)", fontWeight: 700, fontSize: 16, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                📞 Call Karo: +91-9758464721
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}