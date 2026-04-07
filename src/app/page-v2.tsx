"use client";

import { useState } from "react";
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

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-[1280px] flex items-center justify-between px-6 lg:px-20 h-18">
        {/* Wordmark */}
        <Image
          src="/images/logos/kore-header-lapis-sm.png"
          alt="KORE"
          width={80}
          height={28}
          priority
        />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.04em] font-medium text-steel">
          <a href="#approach" className="hover:text-lapis transition-colors">
            {t.nav.approach}
          </a>
          <a href="#products" className="hover:text-lapis transition-colors">
            {t.nav.products}
          </a>
          <a href="#team" className="hover:text-lapis transition-colors">
            {t.nav.team}
          </a>
          <a href="#contact" className="hover:text-lapis transition-colors">
            {t.nav.contact}
          </a>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLocale}
            className="text-[13px] font-medium border border-bone-blue rounded-full px-3 py-1 text-steel hover:text-lapis hover:border-lapis transition-colors cursor-pointer"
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
              className={`block w-5 h-[1.5px] bg-near-black transition-all ${menuOpen ? "rotate-45 translate-y-[4.5px]" : ""}`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-near-black transition-all ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-[1.5px] bg-near-black transition-all ${menuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-bone-blue px-6 py-4 flex flex-col gap-4 shadow-lg rounded-b-2xl">
          <a
            href="#approach"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-near-black"
          >
            {t.nav.approach}
          </a>
          <a
            href="#products"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-near-black"
          >
            {t.nav.products}
          </a>
          <a
            href="#team"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-near-black"
          >
            {t.nav.team}
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-near-black"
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
    <section className="pt-18 bg-white">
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
   HERO - Reference-inspired split with floating cards
   ═══════════════════════════════════════════════ */
function HeroSection() {
  const { t } = useLanguage();
  const heroTextRef = useReveal<HTMLDivElement>();
  return (
    <section className="relative bg-white overflow-hidden sidebar-accent-left">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-20 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="relative z-10 reveal-left" ref={heroTextRef}>
            <div className="inline-flex items-center gap-2 bg-lapis/10 text-lapis text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-lapis rounded-full" />
              {t.hero.label}
            </div>

            <h1 className="text-[clamp(32px,5vw,48px)] font-bold text-near-black leading-[1.1] tracking-tight">
              {t.hero.headline}
              <br />
              <span className="text-lapis">{t.hero.subheadline}</span>
            </h1>

            <p className="mt-6 text-base text-steel leading-[1.7] max-w-lg">
              {t.hero.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#approach"
                className="inline-flex items-center gap-2 bg-lapis text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide hover:bg-deep-lapis transition-colors shadow-lg shadow-lapis/25"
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

          {/* Right: Visual composition with floating cards */}
          <div className="relative hidden md:block min-h-[420px]">
            {/* Main visual area - rounded blue gradient */}
            <div
              className="relative w-full h-[420px] bg-gradient-to-br from-ice via-soft-blue to-bone-blue rounded-3xl overflow-hidden"
              style={{ animation: "visual-enter 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both" }}
            >
              {/* Central molecular visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 relative">
                  {/* DNA-inspired rings - existing spin + added pulse */}
                  <div
                    className="absolute inset-0 rounded-full border-2 border-lapis/20 animate-[spin_20s_linear_infinite]"
                    style={{ animation: "spin 20s linear infinite, pulse-ring 6s ease-in-out infinite" }}
                  />
                  <div
                    className="absolute inset-4 rounded-full border-2 border-sky/30 animate-[spin_15s_linear_infinite_reverse]"
                    style={{ animation: "spin 15s linear infinite reverse, pulse-ring 5s ease-in-out 1s infinite" }}
                  />
                  <div
                    className="absolute inset-8 rounded-full border-2 border-lapis/15 animate-[spin_25s_linear_infinite]"
                    style={{ animation: "spin 25s linear infinite, pulse-ring 4s ease-in-out 0.5s infinite" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1848CC" strokeWidth="1"
                      className="opacity-60"
                      style={{ animation: "glow-pulse 3s ease-in-out infinite" }}
                    >
                      <circle cx="12" cy="12" r="3" />
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating dots for depth - animated */}
              <div
                className="absolute top-12 left-12 w-3 h-3 bg-lapis/20 rounded-full"
                style={{ animation: "float-up 4s ease-in-out infinite" }}
              />
              <div
                className="absolute top-24 right-16 w-2 h-2 bg-sky/30 rounded-full"
                style={{ animation: "float-down 5s ease-in-out 0.5s infinite" }}
              />
              <div
                className="absolute bottom-20 left-20 w-2 h-2 bg-lapis/15 rounded-full"
                style={{ animation: "float-up 6s ease-in-out 1s infinite" }}
              />
              <div
                className="absolute bottom-32 right-24 w-4 h-4 bg-sky/10 rounded-full"
                style={{ animation: "float-down 4.5s ease-in-out 0.8s infinite" }}
              />
            </div>

            {/* Floating badge - top right */}
            <div
              className="absolute -top-2 right-4 bg-white rounded-2xl px-5 py-4 shadow-xl shadow-card-shadow border border-bone-blue/50"
              style={{ animation: "badge-enter-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both, float-up 5s ease-in-out 1.4s infinite" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-lapis/10 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1848CC" strokeWidth="2">
                    <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-near-black">{t.hero.badge1}</p>
                  <p className="text-[10px] text-steel">Verified</p>
                </div>
              </div>
            </div>

            {/* Floating badge - bottom left */}
            <div
              className="absolute bottom-4 -left-4 bg-lapis rounded-2xl px-5 py-4 shadow-xl shadow-lapis/20"
              style={{ animation: "badge-enter-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both, float-down 6s ease-in-out 1.6s infinite" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <circle cx="12" cy="12" r="8" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{t.hero.badge2}</p>
                  <p className="text-[10px] text-white/70">Premium</p>
                </div>
              </div>
            </div>

            {/* Floating stat badge - middle right */}
            <div
              className="absolute top-1/2 -right-6 -translate-y-1/2 bg-white rounded-2xl px-4 py-3 shadow-lg shadow-card-shadow border border-bone-blue/50"
              style={{ animation: "badge-enter-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s both, float-up 7s ease-in-out 1.8s infinite" }}
            >
              <p className="text-2xl font-bold text-lapis">99.9%</p>
              <p className="text-[10px] text-steel mt-0.5">Quality Rate</p>
            </div>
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
   FOUNDERS - Horizontal cards with circular photos
   ═══════════════════════════════════════════════ */
function FoundersSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const cardsRef = useRevealChildren<HTMLDivElement>(200);
  return (
    <section id="team" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section tag + header */}
        <div className="inline-flex items-center gap-2 bg-lapis/10 text-lapis text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6">
          {t.founders.label}
        </div>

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

        {/* Founder cards - horizontal layout like reference team section */}
        <div className="grid md:grid-cols-2 gap-8" ref={cardsRef}>
          {t.founders.members.map((member, i) => (
            <div
              key={i}
              className="bg-soft-blue rounded-3xl p-8 md:p-10 hover:shadow-xl hover:shadow-card-shadow transition-all duration-300 reveal-child"
            >
              {/* Top row: avatar + info */}
              <div className="flex items-center gap-5 mb-6">
                {/* Avatar circle */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-lapis to-sky flex items-center justify-center shrink-0 shadow-lg shadow-lapis/20">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20c0-4 3.5-7 7-7s7 3 7 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-near-black tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-lapis font-medium">{member.title}</p>
                </div>
              </div>

              <p className="text-sm text-steel leading-[1.7]">{member.bio}</p>

              {/* Quote */}
              <blockquote className="mt-6 pt-6 border-t border-bone-blue/50">
                <p className="text-base font-light italic text-near-black/80 leading-[1.7] font-[family-name:var(--font-cormorant)]">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </blockquote>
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
    "/images/blog/chelated-minerals.svg",
    "/images/blog/magnesium-comparison.svg",
    "/images/blog/supplement-labels.svg",
  ];

  return (
    <section className="py-20 md:py-28 bg-soft-blue sidebar-accent-right overflow-hidden">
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
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-card-shadow border border-bone-blue/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group reveal-child">
              {/* Cover banner */}
              <div className="aspect-[16/10] overflow-hidden">
                <Image
                  src={articleBanners[i]}
                  alt={article.title}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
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
              width={64}
              height={22}
            />
            <p className="mt-2 text-[13px] text-steel">{t.footer.tagline}</p>
          </div>

          <nav className="flex gap-6 text-[13px] text-steel">
            <a href="#approach" className="hover:text-lapis transition-colors">
              {t.footer.links.about}
            </a>
            <a href="#products" className="hover:text-lapis transition-colors">
              {t.footer.links.products}
            </a>
            <a href="#contact" className="hover:text-lapis transition-colors">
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
