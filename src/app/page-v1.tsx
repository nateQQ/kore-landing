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

/* ═══════════════════════════════════════════════
   HEADER
   ═══════════════════════════════════════════════ */
function Header() {
  const { locale, t, toggleLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-bone-blue">
      <div className="mx-auto max-w-[1280px] flex items-center justify-between px-6 lg:px-20 h-16">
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
        <nav className="md:hidden bg-white border-t border-bone-blue px-6 py-4 flex flex-col gap-4">
          <a
            href="#approach"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-near-black"
          >
            {t.nav.approach}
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
   HERO - Split layout with aperture visual
   ═══════════════════════════════════════════════ */
function HeroSection() {
  const { t } = useLanguage();
  const heroRef = useReveal<HTMLDivElement>();
  return (
    <section className="relative min-h-screen flex items-center bg-white pt-16">
      {/* Subtle dot grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #1848CC 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-20 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div className="reveal-left" ref={heroRef}>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-6">
              {t.hero.label}
            </p>

            <h1 className="text-[clamp(36px,5vw,48px)] font-bold tracking-[0.08em] text-near-black leading-[1.1]">
              {t.hero.headline}
              <br />
              <span className="text-lapis">{t.hero.subheadline}</span>
            </h1>

            <p className="mt-8 text-base text-steel leading-[1.65] max-w-lg">
              {t.hero.description}
            </p>

            <div className="mt-10">
              <a
                href="#approach"
                className="inline-flex items-center gap-2 bg-lapis text-white px-8 py-3.5 rounded-[4px] text-base font-medium tracking-[0.02em] hover:bg-deep-lapis transition-colors"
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

          {/* Right: Aperture visual composition */}
          <div
            className="relative hidden md:flex items-center justify-center min-h-[400px]"
            style={{ animation: "visual-enter 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both" }}
          >
            {/* Outer aperture circle */}
            <div
              className="w-64 h-64 lg:w-80 lg:h-80 rounded-full border-2 border-lapis relative"
              style={{ animation: "pulse-ring 4s ease-in-out infinite" }}
            >
              {/* Middle ring */}
              <div
                className="absolute inset-4 rounded-full border border-lapis/30"
                style={{ animation: "pulse-ring 4s ease-in-out 0.5s infinite" }}
              />
              {/* Inner pupil - golden ratio 38.2% */}
              <div
                className="absolute inset-0 m-auto w-[38.2%] h-[38.2%] bg-lapis/15 rounded-full"
                style={{ animation: "pulse-ring 3s ease-in-out 1s infinite" }}
              />
              {/* Center molecular icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1848CC"
                  strokeWidth="1"
                  className="opacity-60"
                  style={{ animation: "glow-pulse 3s ease-in-out infinite" }}
                >
                  <circle cx="12" cy="12" r="3" />
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
                </svg>
              </div>
            </div>

            {/* Orbiting dots */}
            <div
              className="absolute w-3 h-3 bg-lapis/25 rounded-full"
              style={{
                top: "50%", left: "50%",
                animation: "orbit-cw 12s linear infinite",
              }}
            />
            <div
              className="absolute w-2 h-2 bg-sky/30 rounded-full"
              style={{
                top: "50%", left: "50%",
                animation: "orbit-cw 18s linear infinite reverse",
              }}
            />

            {/* Floating badge - top right */}
            <div
              className="absolute top-12 right-4 lg:right-0 bg-white border border-bone-blue rounded-[4px] px-4 py-2.5 max-w-[140px]"
              style={{ animation: "badge-enter-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both, float-up 5s ease-in-out 1.4s infinite" }}
            >
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-lapis text-center">
                {t.hero.badge1}
              </p>
            </div>

            {/* Floating badge - bottom left */}
            <div
              className="absolute bottom-16 left-4 lg:left-0 bg-lapis rounded-[4px] px-4 py-2.5 max-w-[140px]"
              style={{ animation: "badge-enter-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both, float-down 6s ease-in-out 1.6s infinite" }}
            >
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-white text-center">
                {t.hero.badge2}
              </p>
            </div>

            {/* Decorative ring - subtle, with slow spin */}
            <div
              className="absolute -top-4 -left-4 w-16 h-16 rounded-full border border-bone-blue"
              style={{ animation: "pulse-ring 5s ease-in-out 0.5s infinite" }}
            />
            <div
              className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full border border-bone-blue"
              style={{ animation: "pulse-ring 5s ease-in-out 1.5s infinite" }}
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
          <div className="w-5 h-8 border-2 border-bone-blue rounded-full flex justify-center">
            <div className="w-1 h-2 bg-lapis rounded-full mt-1.5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   STATS BAR - Trust metrics
   ═══════════════════════════════════════════════ */
function StatsBar() {
  const { t } = useLanguage();
  const statsRef = useRevealChildren<HTMLDivElement>(150);
  return (
    <section className="py-14 bg-ice border-y border-bone-blue">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0" ref={statsRef}>
          {t.stats.map((stat, i) => (
            <div
              key={i}
              className={`text-center md:px-6 reveal-child ${i > 0 ? "md:border-l md:border-bone-blue" : ""}`}
            >
              <p className="text-3xl md:text-4xl font-bold text-lapis tracking-[0.04em]">
                {withChantamLink(stat.number)}
              </p>
              <p className="mt-1 text-sm font-medium text-near-black tracking-[0.02em]">
                {stat.label}
              </p>
              <p className="mt-2 text-[13px] text-steel leading-[1.4]">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   APPROACH - Curate / Educate / Consult
   ═══════════════════════════════════════════════ */
function ApproachSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const pillarsRef = useRevealChildren<HTMLDivElement>();
  return (
    <section id="approach" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start reveal-up" ref={headerRef}>
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
              {t.approach.label}
            </p>
            <h2 className="text-[clamp(24px,3vw,30px)] font-bold text-near-black tracking-[0.04em] leading-[1.15]">
              {t.approach.headline}
              <br />
              <span className="text-lapis">{t.approach.subheadline}</span>
            </h2>
          </div>
          <div className="md:pt-8">
            <p className="text-base text-steel leading-[1.65]">
              {t.approach.description}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px bg-bone-blue" />

        {/* Three pillars */}
        <div className="mt-12 grid md:grid-cols-3 gap-6" ref={pillarsRef}>
          {t.approach.pillars.map((pillar, i) => (
            <div
              key={i}
              className="border border-bone-blue p-8 hover:border-lapis transition-colors group reveal-child"
            >
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-3">
                {pillar.key}
              </p>
              <h3 className="text-[clamp(18px,2vw,22px)] font-medium text-near-black tracking-[0.02em]">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm text-steel leading-[1.65]">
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
   FOUNDERS - Two co-founder cards
   ═══════════════════════════════════════════════ */
function FoundersSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const cardsRef = useRevealChildren<HTMLDivElement>(200);
  return (
    <section id="team" className="py-20 md:py-32 bg-ice">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Centered header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-up" ref={headerRef}>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
            {t.founders.label}
          </p>
          <h2 className="text-[clamp(24px,3vw,30px)] font-bold text-near-black tracking-[0.04em] leading-[1.15]">
            {t.founders.headline}
          </h2>
          <p className="mt-4 text-base text-steel leading-[1.65]">
            {t.founders.description}
          </p>
        </div>

        {/* Founder cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto" ref={cardsRef}>
          {t.founders.members.map((member, i) => (
            <div
              key={i}
              className="bg-white border border-bone-blue p-8 md:p-10 reveal-child"
            >
              {/* Aperture frame - photo placeholder */}
              <div className="w-24 h-24 rounded-full border-2 border-lapis mx-auto relative mb-6">
                <div className="absolute inset-0 m-auto w-[38.2%] h-[38.2%] bg-lapis/10 rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1848CC"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20c0-4 3.5-7 7-7s7 3 7 7" />
                  </svg>
                </div>
              </div>

              {/* Info */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-near-black tracking-[0.02em]">
                  {member.name}
                </h3>
                <p className="mt-1 text-[13px] text-steel">{member.title}</p>
              </div>

              <p className="text-sm text-steel leading-[1.65]">{member.bio}</p>

              {/* Quote - serif, editorial register */}
              <blockquote className="mt-6 pt-6 border-t border-bone-blue">
                <p className="text-[17px] font-light italic text-near-black leading-[1.65] font-[family-name:var(--font-cormorant)]">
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
   PRODUCTS - Grid layout inspired by departments
   ═══════════════════════════════════════════════ */
function ProductsSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useRevealChildren<HTMLDivElement>(150);

  const productIcons = [
    /* Magnesium - moon/sleep */
    <svg key="mg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>,
    /* Zinc - shield/immunity */
    <svg key="zn" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
    </svg>,
    /* D3+K2 - sun */
    <svg key="d3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>,
    /* Calcium - bone */
    <svg key="ca" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 2c-1.5 0-3 1-3 3s1.5 3 3 3c0 0-1 2-1 4s1 4 1 4c-1.5 0-3 1-3 3s1.5 3 3 3" />
      <path d="M16 2c1.5 0 3 1 3 3s-1.5 3-3 3c0 0 1 2 1 4s-1 4-1 4c1.5 0 3 1 3 3s-1.5 3-3 3" />
    </svg>,
  ];

  const accentTextMap: Record<string, string> = {
    storm: "text-storm",
    lapis: "text-lapis",
    sky: "text-sky",
    frost: "text-frost",
  };

  return (
    <section id="products" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start reveal-left" ref={headerRef}>
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
              {t.products.label}
            </p>
            <h2 className="text-[clamp(24px,3vw,30px)] font-bold text-near-black tracking-[0.04em] leading-[1.15]">
              {t.products.headline}
            </h2>
          </div>
          <div className="md:pt-8">
            <p className="text-base text-steel leading-[1.65]">
              {t.products.description}
            </p>
          </div>
        </div>

        {/* Product grid - 2x2 */}
        <div className="mt-14 grid md:grid-cols-2 gap-6" ref={gridRef}>
          {t.products.items.map((product, i) => (
            <div
              key={i}
              className="group relative border border-bone-blue hover:border-lapis transition-colors reveal-child"
            >
              {/* Accent top bar */}
              <div
                className={`h-[3px] ${accentMap[product.accent] ?? "bg-lapis"}`}
              />

              <div className="p-8">
                {/* Top row: index + icon */}
                <div className="flex items-start justify-between mb-6">
                  <span className="text-[11px] font-bold tracking-[0.16em] text-lapis">
                    {product.index}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-full border border-bone-blue flex items-center justify-center ${accentTextMap[product.accent] ?? "text-lapis"} group-hover:border-current transition-colors`}
                  >
                    {productIcons[i]}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-near-black tracking-[0.02em] group-hover:text-lapis transition-colors">
                  {product.name}
                </h3>
                <p className="mt-3 text-sm text-steel leading-[1.65]">
                  {product.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Partner note */}
        <div className="mt-12 text-center">
          <p className="text-[13px] text-steel">{t.products.partner}</p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   TRUST - Why choose KORE
   ═══════════════════════════════════════════════ */
function TrustSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useRevealChildren<HTMLDivElement>(150);

  const icons = [
    /* Authentic - checkmark shield */
    <svg key="shield" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A8CD8" strokeWidth="1.5">
      <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>,
    /* GSP - temperature */
    <svg key="temp" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A8CD8" strokeWidth="1.5">
      <path d="M14 14.76V3.5a2.5 2.5 0 10-5 0v11.26a4.5 4.5 0 105 0z" />
    </svg>,
    /* Pharmacist - users */
    <svg key="users" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A8CD8" strokeWidth="1.5">
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M21 20c0-2.8-1.8-5-4-5" />
    </svg>,
    /* Labels - document */
    <svg key="doc" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A8CD8" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>,
  ];

  return (
    <section className="py-20 md:py-32 bg-near-black text-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Centered header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal-up" ref={headerRef}>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-sky mb-4">
            {t.trust.label}
          </p>
          <h2 className="text-[clamp(24px,3vw,30px)] font-bold tracking-[0.04em] leading-[1.15]">
            {t.trust.headline}
          </h2>
        </div>

        {/* Trust items - 2x2 grid */}
        <div className="grid md:grid-cols-2 gap-6" ref={gridRef}>
          {t.trust.items.map((item, i) => (
            <div
              key={i}
              className="flex gap-5 p-6 border border-white/10 bg-white/[0.03] reveal-child"
            >
              <div className="shrink-0 w-12 h-12 rounded-full border border-white/15 flex items-center justify-center">
                {icons[i]}
              </div>
              <div>
                <h3 className="font-bold text-base tracking-[0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-white/65 leading-[1.65]">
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
   KNOWLEDGE - Blog preview cards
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
    <section className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Split header */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start mb-14 reveal-up" ref={headerRef}>
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
              {t.knowledge.label}
            </p>
            <h2 className="text-[clamp(24px,3vw,30px)] font-bold text-near-black tracking-[0.04em] leading-[1.15]">
              {t.knowledge.headline}
            </h2>
          </div>
          <div className="md:pt-8">
            <p className="text-base text-steel leading-[1.65]">
              {t.knowledge.description}
            </p>
          </div>
        </div>

        {/* Article cards - 3 columns */}
        <div className="grid md:grid-cols-3 gap-6" ref={articlesRef}>
          {t.knowledge.articles.map((article, i) => (
            <div key={i} className="border border-bone-blue group reveal-child">
              {/* Cover banner */}
              <div className="aspect-[16/10] bg-ice overflow-hidden">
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
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis">
                  {article.tag}
                </span>
                <h3 className="mt-3 text-base font-medium text-near-black leading-snug tracking-[0.02em]">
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
   CTA - Newsletter signup
   ═══════════════════════════════════════════════ */
function CTASection() {
  const { t } = useLanguage();
  const ctaRef = useReveal<HTMLDivElement>();
  return (
    <section id="contact" className="py-20 md:py-32 bg-ice">
      <div className="mx-auto max-w-2xl px-6 text-center reveal-scale" ref={ctaRef}>
        <h2 className="text-[clamp(24px,3vw,30px)] font-bold text-near-black tracking-[0.04em] leading-[1.15]">
          {t.cta.headline}
        </h2>
        <p className="mt-4 text-base text-steel leading-[1.65]">
          {t.cta.description}
        </p>

        <form
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder={t.cta.placeholder}
            className="flex-1 px-4 py-3 border border-bone-blue rounded-[4px] text-sm bg-white focus:outline-none focus:border-lapis transition-colors"
          />
          <button
            type="submit"
            className="bg-lapis text-white px-6 py-3 rounded-[4px] text-sm font-medium tracking-[0.02em] hover:bg-deep-lapis transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.cta.button}
          </button>
        </form>

        <p className="mt-4 text-xs text-steel">{t.cta.note}</p>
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
    <footer className="py-12 bg-white border-t border-bone-blue">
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
            <a
              href="#approach"
              className="hover:text-lapis transition-colors"
            >
              {t.footer.links.about}
            </a>
            <a
              href="#contact"
              className="hover:text-lapis transition-colors"
            >
              {t.footer.links.contact}
            </a>
          </nav>
        </div>

        {/* Lapis section divider */}
        <div className="mt-8 h-px bg-lapis" />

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
export default function LandingV1() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <HeroSection />
        <StatsBar />
        <ApproachSection />
        <FoundersSection />
        <TrustSection />
        <KnowledgeSection />
        <CTASection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
