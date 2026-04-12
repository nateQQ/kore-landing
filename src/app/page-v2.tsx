"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { LanguageProvider, useLanguage } from "@/lib/LanguageContext";
import { withChantamLink } from "@/lib/renderLinks";
import { useReveal, useRevealChildren } from "@/lib/useReveal";

/* ─── Accent color map (product accents) ─── */
const accentMap: Record<string, string> = {
  storm: "bg-storm",
  lapis: "bg-lapis",
  sky: "bg-sky",
  frost: "bg-frost",
};

const accentTextMap: Record<string, string> = {
  storm: "text-storm",
  lapis: "text-lapis",
  sky: "text-sky",
  frost: "text-frost",
};

const accentBgLightMap: Record<string, string> = {
  storm: "bg-storm/10",
  lapis: "bg-lapis/10",
  sky: "bg-sky/10",
  frost: "bg-frost/10",
};

/* ═══════════════════════════════════════════════
   HEADER
   ═══════════════════════════════════════════════ */
function Header() {
  const { locale, t, toggleLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md transition-colors duration-300 ${scrolled ? "bg-lapis" : "bg-transparent"}`}>
      <div className="mx-auto max-w-[1280px] flex items-center justify-between px-6 lg:px-20 h-18">
        {/* Wordmark - white version */}
        <Image
          src="/images/logos/kore-header-white-sm.png"
          alt="KORE"
          width={104}
          height={37}
          priority
        />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.04em] font-medium text-white/80">
          <a href="#approach" className="hover:text-white transition-colors">
            {t.nav.approach}
          </a>
          <a href="#knowledge" className="hover:text-white transition-colors">
            {t.nav.products}
          </a>
          <a href="#team" className="hover:text-white transition-colors">
            {t.nav.team}
          </a>
          <a href="mailto:ann@kore.vn" className="hover:text-white transition-colors">
            {t.nav.contact}
          </a>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLocale}
            className="text-[13px] font-medium border border-white/30 rounded-full px-3 py-1 text-white/80 hover:text-white hover:border-white transition-colors cursor-pointer"
          >
            {locale === "vi" ? "EN" : "VI"}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            aria-label="Menu"
          >
            <span
              className={`block w-5 h-[1.5px] bg-white transition-all ${menuOpen ? "rotate-45 translate-y-[4.5px]" : ""}`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-white transition-all ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className={`md:hidden border-t border-white/10 px-6 py-4 flex flex-col gap-4 ${scrolled ? "bg-deep-lapis" : "bg-[#040D2E]/95 backdrop-blur-md"}`}>
          <a
            href="#approach"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            {t.nav.approach}
          </a>
          <a
            href="#knowledge"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            {t.nav.products}
          </a>
          <a
            href="#team"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            {t.nav.team}
          </a>
          <a
            href="mailto:ann@kore.vn"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            {t.nav.contact}
          </a>
        </nav>
      )}
    </header>
  );
}

/* ═══════════════════════════════════════════════
   STATS BAR - Top trust metrics (like reference)
   ═══════════════════════════════════════════════ */
function StatsBar() {
  const { t } = useLanguage();
  const statsRef = useRevealChildren<HTMLDivElement>(120);
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6" ref={statsRef}>
          {t.stats.map((stat, i) => (
            <div key={i} className="text-center reveal-child">
              <p className="text-3xl md:text-4xl font-bold text-lapis tracking-tight">
                {withChantamLink(stat.number)}
              </p>
              <p className="mt-1 text-xs text-steel tracking-wide uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   HERO - Full-bleed abstract with overlaid text
   ═══════════════════════════════════════════════ */
function HeroSection() {
  const { t } = useLanguage();
  return (
    <section className="relative flex items-center overflow-hidden" style={{ minHeight: "100vh", background: "linear-gradient(135deg, #040D2E 0%, #081545 40%, #040D2E 100%)" }}>
      {/* ── Abstract background layer ── */}

      {/* Radial glow - offset right */}
      <div
        className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(24,72,204,0.2) 0%, rgba(10,36,114,0.08) 35%, transparent 65%)",
          animation: "glow-pulse 8s ease-in-out infinite",
        }}
      />

      {/* Concentric aperture rings - centered right of hero */}
      {[480, 390, 310, 240, 170, 110, 65].map((size, i) => (
        <div
          key={i}
          className="absolute pointer-events-none rounded-full"
          style={{
            width: size,
            height: size,
            top: "50%",
            left: "62%",
            marginLeft: -size / 2,
            marginTop: -size / 2,
            border: `${i >= 4 ? 1.5 : 1}px solid rgba(26,140,216,${0.15 + i * 0.07})`,
            boxShadow: i >= 4 ? `0 0 ${8 + i * 4}px rgba(26,140,216,${0.1 + i * 0.04})` : "none",
            animation: `spin ${60 - i * 6}s linear infinite ${i % 2 === 0 ? "" : "reverse"}, pulse-ring ${7 + i}s ease-in-out ${i * 0.4}s infinite`,
          }}
        />
      ))}

      {/* Pupil - Aperture Mark */}
      <div
        className="absolute pointer-events-none w-8 h-8 rounded-full"
        style={{
          top: "50%",
          left: "62%",
          marginLeft: -16,
          marginTop: -16,
          background: "rgba(26,140,216,0.7)",
          boxShadow: "0 0 24px rgba(26,140,216,0.6), 0 0 48px rgba(26,140,216,0.3)",
          animation: "glow-pulse 4s ease-in-out infinite",
        }}
      />

      {/* Orbital dots - true circular orbits around center (62%, 50%) */}
      {[
        { radius: 85,  size: 5, dur: 18, phase: 0.10, color: "rgba(26,140,216,0.90)" },
        { radius: 120, size: 4, dur: 23, phase: 0.42, color: "rgba(26,140,216,0.75)", rev: true },
        { radius: 155, size: 6, dur: 30, phase: 0.68, color: "rgba(26,140,216,0.85)" },
        { radius: 195, size: 3, dur: 40, phase: 0.22, color: "rgba(123,159,212,0.80)", rev: true },
        { radius: 240, size: 4, dur: 52, phase: 0.55, color: "rgba(26,140,216,0.65)" },
      ].map((orb, i) => (
        /* Wrapper anchored at ring center — rotates to drive the orbit */
        <div
          key={`orb${i}`}
          className="absolute pointer-events-none"
          style={{
            top: "50%",
            left: "62%",
            width: 0,
            height: 0,
            animation: `spin ${orb.dur}s linear ${-(orb.phase * orb.dur)}s infinite${orb.rev ? " reverse" : ""}`,
          }}
        >
          {/* Dot offset from center = orbit radius */}
          <div
            className="absolute rounded-full"
            style={{
              width: orb.size,
              height: orb.size,
              left: orb.radius,
              top: -orb.size / 2,
              background: orb.color,
              boxShadow: `0 0 ${orb.size * 3}px ${orb.color}`,
            }}
          />
        </div>
      ))}

      {/* Arc segments */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{ animation: "spin 90s linear infinite" }}
      >
        <path
          d="M800 160 A200 200 0 0 1 1000 360"
          stroke="rgba(26,140,216,0.1)"
          strokeWidth="0.8"
        />
        <path
          d="M800 560 A200 200 0 0 1 600 360"
          stroke="rgba(24,72,204,0.08)"
          strokeWidth="0.8"
        />
      </svg>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={{ animation: "spin 70s linear infinite reverse" }}
      >
        <path
          d="M560 360 A280 280 0 0 1 800 80"
          stroke="rgba(123,159,212,0.06)"
          strokeWidth="0.5"
        />
        <path
          d="M1040 360 A280 280 0 0 1 800 640"
          stroke="rgba(24,72,204,0.05)"
          strokeWidth="0.5"
        />
      </svg>

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #7B9FD4 0.5px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Keyword labels - orbiting the ring cluster */}
      <span
        className="absolute pointer-events-none text-[10px] font-bold tracking-[0.22em] uppercase text-sky/40 hero-content-animated"
        style={{ top: "19%", left: "65%", animationDelay: "1.2s" }}
      >
        {t.hero.badge1}
      </span>
      <span
        className="absolute pointer-events-none text-[10px] font-bold tracking-[0.22em] uppercase text-sky/35 hero-content-animated"
        style={{ bottom: "20%", left: "68%", animationDelay: "1.5s" }}
      >
        {t.hero.badge2}
      </span>
      <span
        className="absolute pointer-events-none text-[9px] tracking-[0.28em] uppercase text-frost/30 hero-content-animated"
        style={{ top: "40%", left: "80%", animationDelay: "1.8s" }}
      >
        Evidence-based
      </span>
      <span
        className="absolute pointer-events-none text-[9px] tracking-[0.25em] uppercase text-sky/25 hero-content-animated"
        style={{ bottom: "32%", left: "76%", animationDelay: "2.1s" }}
      >
        Healthspan
      </span>

      {/* ── Content layer ── */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-20 pt-28 pb-16 w-full">
        <div className="max-w-2xl hero-content-animated" style={{ animationDelay: "0.3s" }}>
          <h1 className="text-[clamp(44px,7vw,72px)] font-bold text-white leading-[1.02] tracking-tight">
            {t.hero.headline}
            <br />
            <span className="text-sky">{t.hero.subheadline}</span>
          </h1>

          <p className="mt-8 text-lg text-white/50 font-medium leading-[1.5] max-w-xl">
            {t.hero.movement}
          </p>

          <p className="mt-4 text-base text-white/35 leading-[1.7] max-w-lg">
            {t.hero.description}
          </p>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="#approach"
              className="inline-flex items-center gap-2 bg-white text-lapis px-8 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-ice transition-colors"
            >
              {t.hero.cta}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 3L13 8L8 13M13 8H3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}

/* ═══════════════════════════════════════════════
   APPROACH - Rounded cards with icons
   ═══════════════════════════════════════════════ */
function ApproachSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const cardsRef = useRevealChildren<HTMLDivElement>();

  const pillarIcons = [
    <svg key="curate" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 12l2 2 4-4" />
      <circle cx="12" cy="12" r="10" />
    </svg>,
    <svg key="educate" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
    </svg>,
    <svg key="consult" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M21 20c0-2.8-1.8-5-4-5" />
    </svg>,
  ];

  return (
    <section id="approach" className="py-20 md:py-28 bg-soft-blue sidebar-accent-right overflow-hidden">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section tag */}
        <div className="inline-flex items-center gap-2 bg-lapis/10 text-lapis text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
          {t.approach.label}
        </div>

        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start reveal-up" ref={headerRef}>
          <h2 className="text-[clamp(28px,3.5vw,36px)] font-bold text-near-black tracking-tight leading-[1.15]">
            {t.approach.headline}
            <br />
            <span className="text-lapis">{t.approach.subheadline}</span>
          </h2>
          <div className="md:pt-4">
            <p className="text-base text-steel leading-[1.7]">
              {t.approach.description}
            </p>
          </div>
        </div>

        {/* The Gap - problem statement */}
        <div className="mt-12 border-t border-lapis/10 pt-10">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-lapis/40 mb-8">
            {t.approach.gap.label}
          </p>
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {t.approach.gap.items.map((item, i) => (
              <div key={i}>
                <span className="text-[11px] font-bold tracking-[0.15em] text-lapis/25 uppercase tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-2 text-[15px] font-bold text-near-black leading-snug">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-steel leading-[1.65]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Three pillar cards */}
        <div className="mt-14 grid md:grid-cols-3 gap-6" ref={cardsRef}>
          {t.approach.pillars.map((pillar, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-lg shadow-card-shadow border border-bone-blue/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group reveal-child"
            >
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-xl bg-lapis/10 flex items-center justify-center text-lapis mb-6 group-hover:bg-lapis group-hover:text-white transition-colors">
                {pillarIcons[i]}
              </div>

              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-lapis/60 mb-2">
                {pillar.key}
              </p>
              <h3 className="text-lg font-bold text-near-black tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-steel leading-[1.7]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOUNDERS - Side-photo editorial cards
   ═══════════════════════════════════════════════ */
const founderPhotos = [
  {
    src: "/images/team/Tu-Anh-2.jpg",
    imgStyle: { objectPosition: "62% top", transform: "scale(1.2) translateY(-10%)", transformOrigin: "62% top" },
  },
  {
    src: "/images/team/Tu-nguyen.jpeg",
    imgStyle: { objectPosition: "center top" },
  },
];

function FoundersSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const cardsRef = useRevealChildren<HTMLDivElement>(200);
  return (
    <section id="team" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section label */}
        <div className="inline-flex items-center gap-2 bg-lapis/10 text-lapis text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
          {t.founders.label}
        </div>

        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start mb-14 reveal-up" ref={headerRef}>
          <h2 className="text-[clamp(28px,3.5vw,36px)] font-bold text-near-black tracking-tight leading-[1.15]">
            {t.founders.headline}
          </h2>
          <div className="md:pt-4">
            <p className="text-base text-steel leading-[1.7]">
              {t.founders.description}
            </p>
          </div>
        </div>

        {/* Founder cards */}
        <div className="grid md:grid-cols-2 gap-8" ref={cardsRef}>
          {t.founders.members.map((member, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-soft-blue flex flex-col sm:flex-row hover:shadow-xl hover:shadow-card-shadow transition-all duration-300 reveal-child"
            >
              {/* ── Photo panel ── */}
              <div
                className="relative shrink-0 w-full sm:w-[42%]"
                style={{ minHeight: "300px" }}
              >
                <Image
                  src={founderPhotos[i].src}
                  alt={member.name}
                  fill
                  className="object-cover"
                  style={founderPhotos[i].imgStyle}
                  sizes="(max-width: 640px) 100vw, 260px"
                />
                {/* Subtle bottom fade so photo bleeds into content on mobile */}
                <div className="absolute bottom-0 inset-x-0 h-16 sm:hidden bg-gradient-to-t from-soft-blue to-transparent" />
              </div>

              {/* ── Content panel ── */}
              <div className="flex-1 p-7 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-near-black tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1 mb-5 text-sm font-medium text-lapis">
                    {member.title}
                  </p>
                  <p className="text-sm text-steel leading-[1.75]">
                    {member.bio}
                  </p>
                </div>

                {/* Quote */}
                <blockquote className="mt-6 pt-5 border-t border-bone-blue/60">
                  <p className="text-[15px] font-light italic text-near-black/75 leading-[1.7] font-[family-name:var(--font-cormorant)]">
                    &ldquo;{member.quote}&rdquo;
                  </p>
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PRODUCTS - Icon grid inspired by departments
   ═══════════════════════════════════════════════ */
function ProductsSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useRevealChildren<HTMLDivElement>(100);

  const productIcons = [
    /* Magnesium - moon/sleep */
    <svg key="mg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>,
    /* Zinc - shield/immunity */
    <svg key="zn" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
    </svg>,
    /* D3+K2 - sun */
    <svg key="d3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>,
    /* Calcium - bone */
    <svg key="ca" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 2c-1.5 0-3 1-3 3s1.5 3 3 3c0 0-1 2-1 4s1 4 1 4c-1.5 0-3 1-3 3s1.5 3 3 3" />
      <path d="M16 2c1.5 0 3 1 3 3s-1.5 3-3 3c0 0 1 2 1 4s-1 4-1 4c1.5 0 3 1 3 3s-1.5 3-3 3" />
    </svg>,
  ];

  return (
    <section id="products" className="py-20 md:py-28 bg-white sidebar-accent-left overflow-hidden">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section tag */}
        <div className="inline-flex items-center gap-2 bg-lapis/10 text-lapis text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
          {t.products.label}
        </div>

        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start reveal-left" ref={headerRef}>
          <h2 className="text-[clamp(28px,3.5vw,36px)] font-bold text-near-black tracking-tight leading-[1.15]">
            {t.products.headline}
          </h2>
          <div className="md:pt-4">
            <p className="text-base text-steel leading-[1.7]">
              {t.products.description}
            </p>
          </div>
        </div>

        {/* Product grid - 2x2 with icons like departments */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6" ref={gridRef}>
          {t.products.items.map((product, i) => (
            <div
              key={i}
              className="bg-soft-blue rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-card-shadow hover:-translate-y-1 transition-all duration-300 group reveal-child"
            >
              {/* Icon in circle */}
              <div className={`w-16 h-16 rounded-full ${accentBgLightMap[product.accent] ?? "bg-lapis/10"} flex items-center justify-center mx-auto mb-4 ${accentTextMap[product.accent] ?? "text-lapis"} group-hover:scale-110 transition-transform`}>
                {productIcons[i]}
              </div>

              {/* Product index */}
              <span className="text-[10px] font-bold tracking-widest text-steel/60 uppercase">
                {product.index}
              </span>

              <h3 className="mt-2 text-sm font-bold text-near-black tracking-tight leading-snug group-hover:text-lapis transition-colors">
                {product.name}
              </h3>
              <p className="mt-2 text-xs text-steel leading-[1.6]">
                {product.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Partner note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-steel max-w-2xl mx-auto">{t.products.partner}</p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   TRUST - Floating badge-style cards
   ═══════════════════════════════════════════════ */
function TrustSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useRevealChildren<HTMLDivElement>(150);

  const icons = [
    <svg key="shield" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>,
    <svg key="temp" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 14.76V3.5a2.5 2.5 0 10-5 0v11.26a4.5 4.5 0 105 0z" />
    </svg>,
    <svg key="users" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M21 20c0-2.8-1.8-5-4-5" />
    </svg>,
    <svg key="doc" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>,
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-near-black via-ocean to-near-black text-white overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section tag */}
        <div className="inline-flex items-center gap-2 bg-white/10 text-sky text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
          {t.trust.label}
        </div>

        <h2 className="text-[clamp(28px,3.5vw,36px)] font-bold tracking-tight leading-[1.15] mb-14 reveal-up" ref={headerRef}>
          {t.trust.headline}
        </h2>

        {/* Trust items - 2x2 grid with rounded cards */}
        <div className="grid md:grid-cols-2 gap-6" ref={gridRef}>
          {t.trust.items.map((item, i) => (
            <div
              key={i}
              className="flex gap-5 p-6 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm hover:bg-white/[0.1] transition-colors reveal-child"
            >
              <div className="shrink-0 w-14 h-14 rounded-xl bg-sky/20 flex items-center justify-center text-sky">
                {icons[i]}
              </div>
              <div>
                <h3 className="font-bold text-base tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-white/60 leading-[1.7]">
                  {withChantamLink(item.desc)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   KNOWLEDGE - Blog cards with rounded design
   ═══════════════════════════════════════════════ */
function KnowledgeSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const articlesRef = useRevealChildren<HTMLDivElement>(150);

  const articleBanners = [
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80&auto=format&fit=crop",
  ];

  return (
    <section id="knowledge" className="py-20 md:py-28 bg-soft-blue sidebar-accent-right overflow-hidden">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section tag */}
        <div className="inline-flex items-center gap-2 bg-lapis/10 text-lapis text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
          {t.knowledge.label}
        </div>

        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start mb-14 reveal-up" ref={headerRef}>
          <h2 className="text-[clamp(28px,3.5vw,36px)] font-bold text-near-black tracking-tight leading-[1.15]">
            {t.knowledge.headline}
          </h2>
          <div className="md:pt-4">
            <p className="text-base text-steel leading-[1.7]">
              {t.knowledge.description}
            </p>
          </div>
        </div>

        {/* Article cards - 3 columns */}
        <div className="grid md:grid-cols-3 gap-6" ref={articlesRef}>
          {t.knowledge.articles.map((article, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-bone-blue/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group reveal-child">
              {/* Cover banner - Unsplash photos */}
              <div className="aspect-[16/10] overflow-hidden relative">
                <Image
                  src={articleBanners[i]}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Coming soon overlay */}
                <div className="absolute inset-0 bg-near-black/30 flex items-center justify-center">
                  <span className="text-white text-xs font-semibold tracking-widest uppercase bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    {article.coming}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-lapis bg-lapis/10 px-3 py-1 rounded-full">
                  {article.tag}
                </span>
                <h3 className="mt-3 text-base font-semibold text-near-black leading-snug tracking-tight group-hover:text-lapis transition-colors">
                  {article.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   CTA - Newsletter signup with rounded design
   ═══════════════════════════════════════════════ */
function CTASection() {
  const { t } = useLanguage();
  const ctaRef = useReveal<HTMLDivElement>();
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <div className="bg-gradient-to-br from-lapis to-ocean rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden reveal-scale" ref={ctaRef}>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-[clamp(24px,3vw,32px)] font-bold tracking-tight leading-[1.15]">
              {t.cta.headline}
            </h2>
            <p className="mt-4 text-base text-white/80 leading-[1.7] max-w-lg mx-auto">
              {t.cta.description}
            </p>

            <form
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder={t.cta.placeholder}
                className="flex-1 px-5 py-3.5 rounded-full text-sm bg-white/15 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-colors"
              />
              <button
                type="submit"
                className="bg-white text-lapis px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-ice transition-colors cursor-pointer whitespace-nowrap shadow-lg"
              >
                {t.cta.button}
              </button>
            </form>

            <p className="mt-4 text-xs text-white/50">{t.cta.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════ */
function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="py-12 bg-soft-blue border-t border-bone-blue/50">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <Image
              src="/images/logos/kore-header-lapis-sm.png"
              alt="KORE"
              width={77}
              height={27}
            />
            <p className="mt-2 text-[13px] text-steel">{t.footer.tagline}</p>
          </div>

          <nav className="flex gap-6 text-[13px] text-steel">
            <a href="#approach" className="hover:text-lapis transition-colors">
              {t.footer.links.about}
            </a>
            <a href="#knowledge" className="hover:text-lapis transition-colors">
              {t.footer.links.products}
            </a>
            <a href="#team" className="hover:text-lapis transition-colors">
              {t.footer.links.blog}
            </a>
            <a href="mailto:ann@kore.vn" className="hover:text-lapis transition-colors">
              {t.footer.links.contact}
            </a>
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-8 h-px bg-lapis/20 rounded-full" />

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-steel">
            &copy; {new Date().getFullYear()} {withChantamLink(t.footer.copyright)}
          </p>
          <p className="text-xs text-steel">
            {t.footer.links.blog}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */
export default function LandingV2() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <HeroSection />
        <ApproachSection />
        <StatsBar />
        <FoundersSection />
        <TrustSection />
        <KnowledgeSection />
        <CTASection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
