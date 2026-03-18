"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/* ── SVG Icons ── */
type IP = { active?: boolean };

function HomeIcon({ active }: IP) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={active ? 2.3 : 1.8}
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  );
}
function AboutIcon({ active }: IP) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={active ? 2.3 : 1.8}
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="8.5" r="0.6" fill="currentColor" strokeWidth={0} />
      <path d="M11 11.5h1v5h1" />
    </svg>
  );
}
function PayIcon({ active }: IP) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={active ? 2.3 : 1.8}
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M2 11h20M6 7V5a2 2 0 012-2h8a2 2 0 012 2v2" />
      <circle cx="16" cy="15" r="1" fill={active ? "currentColor" : "none"} strokeWidth={0} />
      <path d="M16 15h.01" strokeWidth={2.5} />
    </svg>
  );
}
function BoxIcon({ active }: IP) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={active ? 2.3 : 1.8}
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}
function TruckIcon({ active }: IP) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={active ? 2.3 : 1.8}
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h4l3 5v4h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2" />
      <circle cx="18.5" cy="18.5" r="2" />
    </svg>
  );
}
function YBLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
      <path d="M4 9L6.5 5h13L22 9v13a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 014 22V9z"
        fill="rgba(255,255,255,0.2)" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 9A4 4 0 019 9" stroke="white" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M10 13.5l3 3.5 3-3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 17v2.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const NAV = [
  { href: "/",         label: "Home",     Icon: HomeIcon  },
  { href: "/about",    label: "About",    Icon: AboutIcon },
  { href: "/payments", label: "Payments", Icon: PayIcon   },
  { href: "/returns",  label: "Returns",  Icon: BoxIcon   },
  { href: "/delivery", label: "Delivery", Icon: TruckIcon },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* ═══════════════════════════════════════
          TOP NAVBAR  (sticky, full width)
      ═══════════════════════════════════════ */}
      <nav
        className={`sticky top-0 z-[9999] w-full bg-white/95 backdrop-blur-xl border-b border-black/[0.055] font-sans transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_28px_rgba(0,0,0,0.09)]" : ""
        }`}
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* ── inner row ── */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-[62px] md:h-[70px] flex items-center justify-between gap-3 min-w-0">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group no-underline">
            <div
              className="w-9 h-9 md:w-11 md:h-11 rounded-xl md:rounded-[14px] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
              style={{
                background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
                boxShadow: "0 5px 18px rgba(255,107,0,0.38)",
              }}
            >
              <YBLogo />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-[800] text-[18px] md:text-[20px] text-[#0D0D0D] tracking-tight leading-none"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Your<span className="text-[#FF6B00]">Baazar</span>
              </span>
              <span className="hidden sm:block text-[9px] font-[700] text-gray-400 tracking-[0.9px] uppercase mt-[2px]">
                Sell Online · Pan India
              </span>
            </div>
          </Link>

          {/* DESKTOP LINKS (hidden ≤ md) */}
          <ul className="hidden md:flex items-center gap-[2px] list-none m-0 p-0 flex-1 justify-center">
            {NAV.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`relative px-[14px] py-[8px] rounded-[10px] text-[14px] font-[500] no-underline transition-all duration-200 block whitespace-nowrap
                      after:absolute after:bottom-[3px] after:left-1/2 after:right-1/2 after:h-[2px] after:rounded-full after:bg-[#FF6B00] after:transition-all after:duration-250
                      hover:text-[#FF6B00] hover:bg-[rgba(255,107,0,0.06)] hover:after:left-[14px] hover:after:right-[14px]
                      ${active
                        ? "text-[#FF6B00] font-[700] bg-[rgba(255,107,0,0.08)] after:left-[14px] after:right-[14px]"
                        : "text-[#4B5563]"
                      }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* DESKTOP ACTIONS (hidden ≤ md) */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <Link
              href="https://yourbaazar.com/seller/seller/login/"
              target="_blank"
              className="px-[18px] py-[9px] rounded-[10px] text-[13.5px] font-[600] text-[#374151] no-underline border border-[#E5E7EB] transition-all duration-200 hover:border-[#FF6B00] hover:text-[#FF6B00] whitespace-nowrap"
            >
              Login
            </Link>
            <Link
              href="/contact"
              className="group flex items-center gap-[7px] px-[20px] py-[10px] rounded-[11px] text-[14px] font-[700] text-white no-underline whitespace-nowrap relative overflow-hidden transition-all duration-250 hover:-translate-y-[2px]"
              style={{
                background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
                boxShadow: "0 4px 18px rgba(255,107,0,0.38)",
              }}
            >
              {/* shine sweep */}
              <span className="absolute top-0 left-[-100%] w-[55%] h-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-[left] duration-500 group-hover:left-[140%]" />
              <span style={{ animation: "rocketFloat 2.5s ease-in-out infinite", display:"inline-block" }}>🚀</span>
              Seller Bano
            </Link>
          </div>

          {/* MOBILE STRIP — Login + Sell (visible < md only) */}
          <div className="flex md:hidden items-center gap-2 flex-shrink-0">
            <Link
              href="https://yourbaazar.com/seller/seller/login/"
              target="_blank"
              className="px-3 py-[7px] rounded-[9px] text-[12px] font-[700] text-[#374151] no-underline border border-[#E5E7EB] whitespace-nowrap transition-all duration-200 hover:border-[#FF6B00] hover:text-[#FF6B00]"
            >
              Login
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-[5px] px-3 py-[8px] rounded-[10px] text-[12px] font-[800] text-white no-underline whitespace-nowrap"
              style={{
                background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
                boxShadow: "0 3px 12px rgba(255,107,0,0.38)",
                fontFamily: "'Syne',sans-serif",
              }}
            >
              🚀 Sell Karo
            </Link>
          </div>

        </div>
      </nav>

      {/* ═══════════════════════════════════════
          MOBILE BOTTOM NAV  (fixed, < md only)
      ═══════════════════════════════════════ */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-[9998] bg-white/98 backdrop-blur-xl border-t border-black/[0.07]"
        style={{
          boxShadow: "0 -6px 28px rgba(0,0,0,0.07)",
          paddingBottom: "env(safe-area-inset-bottom,0px)",
          fontFamily: "'Plus Jakarta Sans',sans-serif",
        }}
      >
        <div className="grid grid-cols-[repeat(5,1fr)_1.15fr] h-[60px] px-[6px] gap-[3px] items-stretch">

          {/* 5 nav tabs */}
          {NAV.map(({ href, label, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center justify-center gap-[3px] rounded-[12px] no-underline transition-all duration-200 active:scale-90 select-none
                  ${active ? "text-[#FF6B00]" : "text-gray-400"}`}
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                {/* icon pill */}
                <div
                  className={`w-[38px] h-[26px] rounded-[11px] flex items-center justify-center transition-all duration-250 relative
                    ${active ? "bg-[rgba(255,107,0,0.12)]" : ""}`}
                >
                  <Icon active={active} />
                  {/* active dot */}
                  {active && (
                    <span
                      className="absolute top-[-2px] right-[-2px] w-[6px] h-[6px] rounded-full bg-[#FF6B00] border-[1.5px] border-white"
                    />
                  )}
                </div>
                <span
                  className={`text-[9px] leading-none tracking-[0.1px] font-[600] ${
                    active ? "font-[700]" : ""
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}

          {/* SELL NOW CTA tab */}
          <Link
            href="/contact"
            className="flex flex-col items-center justify-center gap-[3px] no-underline rounded-[14px] my-[7px] ml-[2px] relative overflow-hidden active:scale-90 transition-all duration-200"
            style={{
              background: "linear-gradient(135deg,#FF6B00,#FF8C00)",
              boxShadow: "0 4px 14px rgba(255,107,0,0.42)",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {/* shine sweep */}
            <span
              className="absolute top-0 left-[-90%] w-[55%] h-full skew-x-[-15deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
              style={{ animation: "ctaShine 3.2s ease-in-out infinite" }}
            />
            <span
              className="text-[17px] leading-none relative z-10"
              style={{ animation: "ctaFloat 2.8s ease-in-out infinite" }}
            >
              🛒
            </span>
            <span
              className="text-[8.5px] font-[900] uppercase tracking-[0.5px] text-white leading-none relative z-10"
              style={{ fontFamily: "'Syne',sans-serif" }}
            >
              Sell Now
            </span>
          </Link>

        </div>
      </nav>

      {/* ── Keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes rocketFloat {
          0%,100%{ transform:translateY(0) rotate(0deg); }
          50%{ transform:translateY(-2px) rotate(8deg); }
        }
        @keyframes ctaFloat {
          0%,100%{ transform:translateY(0) scale(1); }
          50%{ transform:translateY(-2.5px) scale(1.08); }
        }
        @keyframes ctaShine {
          0%,65%,100%{ left:-90%; }
          40%{ left:130%; }
        }
        /* Push page content above bottom nav on mobile */
        @media (max-width: 767px) {
          body { padding-bottom: 68px !important; }
        }
      `}</style>
    </>
  );
}
