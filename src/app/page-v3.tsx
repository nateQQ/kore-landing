"use client";

import { useState } from "react";
import Image from "next/image";
import { LanguageProvider, useLanguage } from "@/lib/LanguageContext";
import { withChantamLink } from "@/lib/renderLinks";
import { useReveal, useRevealChildren } from "@/lib/useReveal";

/* ═══════════════════════════════════════════════
   V3 — Radial-inspired minimal layout
   Cool-toned KORE design system, generous whitespace,
   full-viewport hero, centered typography, scroll flow
   ═══════════════════════════════════════════════ */

/* ─── HEADER ─── */
function Header() {
  const { locale, t, toggleLocale } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-bone-blue">
      <div className="mx-auto max-w-[1280px] flex items-center justify-between px-6 lg:px-20 h-16">
        <Image
          src="/images/logos/kore-header-lapis-sm.png"
          alt="KORE"
          width={80}
          height={28}
          priority
        />

        <nav className="hidden md:flex items-center gap-8 text-[15px] tracking-[0.04em] font-medium text-near-black">
          <a href="#mission" className="hover:text-lapis transition-colors">
            {t.nav.approach}
          </a>
          <a href="#team" className="hover:text-lapis transition-colors">
            {t.nav.team}
          </a>
          <a href="#contact" className="hover:text-lapis transition-colors">
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLocale}
            className="text-[13px] font-medium border border-bone-blue px-3 py-1 text-steel hover:text-lapis hover:border-lapis transition-colors cursor-pointer"
            style={{ borderRadius: 4 }}
          >
            {locale === "vi" ? "EN" : "VI"}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-lapis text-white text-[15px] font-medium tracking-[0.02em] px-6 py-2.5 hover:bg-deep-lapis transition-colors"
            style={{ borderRadius: 4 }}
          >
            {t.hero.cta}
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            aria-label="Menu"
          >
            <span className={`block w-5 h-[1.5px] bg-near-black transition-all ${menuOpen ? "rotate-45 translate-y-[4.5px]" : ""}`} />
            <span className={`block w-5 h-[1.5px] bg-near-black transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-[1.5px] bg-near-black transition-all ${menuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-bone-blue px-6 py-4 flex flex-col gap-4">
          {[
            { href: "#mission", label: t.nav.approach },
            { href: "#team", label: t.nav.team },
            { href: "#contact", label: t.nav.contact },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-near-black"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ─── HERO — Full viewport, centered, single focus ─── */
function HeroSection() {
  const { t } = useLanguage();
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ height: "100vh", minHeight: 700, backgroundColor: "#EEF3FF" }}
    >
      {/* Concentric aperture circles — animated intro */}
      {/* Outermost arc */}
      <div
        className="absolute rounded-full aperture-ring"
        style={{
          width: "160vmax",
          height: "160vmax",
          left: "50%",
          top: "50%",
          backgroundColor: "#D8E0F5",
          animationDelay: "0.1s",
        }}
      />
      {/* Middle arc */}
      <div
        className="absolute rounded-full aperture-ring"
        style={{
          width: "120vmax",
          height: "120vmax",
          left: "50%",
          top: "50%",
          backgroundColor: "#E4EAFB",
          animationDelay: "0.25s",
        }}
      />
      {/* Inner arc */}
      <div
        className="absolute rounded-full aperture-ring"
        style={{
          width: "90vmax",
          height: "90vmax",
          left: "50%",
          top: "50%",
          backgroundColor: "#F0F4FF",
          animationDelay: "0.4s",
        }}
      />
      {/* Center glow */}
      <div
        className="absolute rounded-full aperture-ring"
        style={{
          width: "60vmax",
          height: "60vmax",
          left: "50%",
          top: "50%",
          backgroundColor: "#FAFCFF",
          animationDelay: "0.55s",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center hero-content-animated" style={{ animationDelay: "0.7s" }}>
        {/* Micro label */}
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-8">
          {t.hero.label}
        </p>

        {/* Headline */}
        <h1
          className="text-near-black leading-[1.05]"
          style={{
            fontSize: "clamp(36px, 5.5vw, 56px)",
            fontWeight: 700,
            letterSpacing: "0.08em",
            maxWidth: 720,
          }}
        >
          {t.hero.headline}
          <br />
          <span className="text-lapis">{t.hero.subheadline}</span>
        </h1>

        {/* Description */}
        <p
          className="mt-8 text-steel leading-[1.65] max-w-lg"
          style={{ fontSize: 17 }}
        >
          {t.hero.description}
        </p>

        {/* CTA */}
        <a
          href="#mission"
          className="mt-10 inline-flex items-center gap-2 bg-lapis text-white px-8 py-3.5 text-base font-medium tracking-[0.02em] hover:bg-deep-lapis transition-colors"
          style={{ borderRadius: 4 }}
        >
          {t.hero.cta}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3L13 8L8 13M13 8H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        {/* Scroll indicator - Radial style */}
        <div className="mt-16 flex flex-col items-center">
          <div
            className="rounded-full"
            style={{ width: 5, height: 5, backgroundColor: "rgba(24, 72, 204, 0.3)" }}
          />
          <div style={{ width: 1, height: 160, backgroundColor: "rgba(24, 72, 204, 0.12)" }} />
        </div>
      </div>
    </section>
  );
}

/* ─── MISSION — Split layout like Radial's WhyWeExist ─── */
function MissionSection() {
  const { t } = useLanguage();
  const leftRef = useReveal<HTMLDivElement>();
  const rightRef = useReveal<HTMLDivElement>();

  const tags = [
    { vi: "Chelated minerals", en: "Chelated minerals" },
    { vi: "Sinh kha dung cao", en: "High bioavailability" },
    { vi: "Third-party tested", en: "Third-party tested" },
    { vi: "Khong prop blend", en: "No proprietary blends" },
    { vi: "Cong thuc minh bach", en: "Transparent formulas" },
  ];

  return (
    <section id="mission" style={{ padding: "96px 0" }}>
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <div className="flex flex-col md:flex-row">
          {/* Left */}
          <div className="md:w-1/2 pr-0 md:pr-12 reveal-left" ref={leftRef}>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
              {t.approach.label}
            </p>
            <h2
              className="text-near-black leading-[1.1]"
              style={{
                fontSize: "clamp(28px, 3.5vw, 44px)",
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              {t.approach.headline}
            </h2>

            {/* Tags - like Radial's condition pills but KORE-styled */}
            <div className="flex flex-wrap gap-2 mt-8">
              {tags.map((tag) => (
                <span
                  key={tag.en}
                  className="inline-block text-[13px] text-near-black border border-bone-blue px-4 py-1.5"
                  style={{ borderRadius: 2 }}
                >
                  {tag.en}
                </span>
              ))}
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="hidden md:block mx-10"
            style={{ width: 1, backgroundColor: "var(--color-bone-blue)" }}
          />

          {/* Right */}
          <div className="md:w-1/2 mt-10 md:mt-0 flex items-center reveal-right" ref={rightRef}>
            <p className="text-[18px] text-near-black leading-[1.65]">
              {t.approach.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── APPROACH — Three pillars like Radial's HowWeWork ─── */
function ApproachSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLHeadingElement>();
  const stepsRef = useRevealChildren<HTMLDivElement>();
  return (
    <section className="py-20 md:py-32 bg-ice">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Heading */}
        <h2
          className="text-near-black leading-[1.1] mb-4 reveal-up"
          ref={headerRef}
          style={{
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          Curate. Educate. Consult.
        </h2>
        <p className="text-[18px] text-steel leading-[1.65] mb-14 max-w-2xl">
          {t.approach.subheadline}
        </p>

        {/* Steps - 3 columns like Radial */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" ref={stepsRef}>
          {t.approach.pillars.map((pillar, i) => (
            <div key={pillar.key} className="reveal-child">
              <p
                className="text-[13px] font-bold tracking-[0.12em] text-lapis/40 mb-3"
                style={{ letterSpacing: "0.05em" }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-[20px] font-bold text-near-black tracking-[0.02em] mb-3">
                {pillar.title}
              </h3>
              <p className="text-[15px] text-steel leading-[1.65]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FOUNDERS — Split: content + card (like Radial's Transformation) ─── */
function FoundersSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLHeadingElement>();
  const cardsRef = useRevealChildren<HTMLDivElement>(200);
  return (
    <section id="team" style={{ padding: "96px 0" }}>
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Section header */}
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
          {t.founders.label}
        </p>
        <h2
          className="text-near-black leading-[1.1] mb-6 reveal-up"
          ref={headerRef}
          style={{
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            maxWidth: 600,
          }}
        >
          {t.founders.headline}
        </h2>
        <p className="text-[18px] text-steel leading-[1.65] mb-16 max-w-2xl">
          {t.founders.description}
        </p>

        {/* Founder cards - side by side */}
        <div className="grid md:grid-cols-2 gap-6" ref={cardsRef}>
          {t.founders.members.map((member, i) => (
            <div
              key={i}
              className="bg-white border border-bone-blue p-8 md:p-10 reveal-child"
            >
              {/* Avatar placeholder - aperture circle */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full border-2 border-lapis relative flex-shrink-0">
                  <div className="absolute inset-0 m-auto w-[38.2%] h-[38.2%] bg-lapis/10 rounded-full" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[14px] font-bold text-lapis">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-near-black tracking-[0.02em]">
                    {member.name}
                  </h3>
                  <p className="text-[13px] text-steel">{member.title}</p>
                </div>
              </div>

              <p className="text-[15px] text-steel leading-[1.65]">
                {member.bio}
              </p>

              {/* Quote - Clinic register, serif */}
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

/* ─── PRODUCTS — Cards like Radial's TreatmentsSection ─── */
function ProductsSection() {
  const { t } = useLanguage();

  const accentBorder: Record<string, string> = {
    storm: "#3A5198",
    lapis: "#1848CC",
    sky: "#1A8CD8",
    frost: "#7B9FD4",
  };

  return (
    <section id="products" className="py-20 md:py-32 bg-ice">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Header */}
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
          {t.products.label}
        </p>
        <h2
          className="text-near-black leading-[1.1] mb-4"
          style={{
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            maxWidth: 600,
          }}
        >
          {t.products.headline}
        </h2>
        <p className="text-[18px] text-steel leading-[1.65] mb-14 max-w-2xl">
          {t.products.description}
        </p>

        {/* Product cards - 2x2 grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {t.products.items.map((product) => (
            <div
              key={product.index}
              className="bg-white border border-bone-blue hover:border-lapis transition-colors group"
            >
              {/* Accent top bar */}
              <div
                className="h-[3px]"
                style={{ backgroundColor: accentBorder[product.accent] ?? "#1848CC" }}
              />
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[13px] font-bold tracking-[0.12em] text-lapis/40">
                    {product.index}
                  </span>
                </div>
                <h3 className="text-[18px] font-bold text-near-black tracking-[0.02em] group-hover:text-lapis transition-colors">
                  {product.name}
                </h3>
                <p className="mt-3 text-[15px] text-steel leading-[1.65]">
                  {product.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Partner note */}
        <p className="mt-12 text-center text-[13px] text-steel">
          {t.products.partner}
        </p>
      </div>
    </section>
  );
}

/* ─── TRUST — Dark section like V1 but with Radial's spacing ─── */
function TrustSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useRevealChildren<HTMLDivElement>(150);
  return (
    <section className="py-20 md:py-32 bg-deep-lapis text-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        {/* Centered header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-up" ref={headerRef}>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-sky mb-4">
            {t.trust.label}
          </p>
          <h2
            className="leading-[1.1]"
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            {t.trust.headline}
          </h2>
        </div>

        {/* Trust items - 2x2 */}
        <div className="grid md:grid-cols-2 gap-6" ref={gridRef}>
          {t.trust.items.map((item, i) => (
            <div
              key={i}
              className="flex gap-5 p-6 border border-white/10 bg-white/[0.03] reveal-child"
            >
              {/* Numbered circle */}
              <div
                className="shrink-0 w-12 h-12 rounded-full border border-white/15 flex items-center justify-center"
              >
                <span className="text-[13px] font-bold text-sky">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-base tracking-[0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] text-white/65 leading-[1.65]">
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

/* ─── KNOWLEDGE — Blog cards like Radial's TreatmentsSection blog ─── */
function KnowledgeSection() {
  const { t } = useLanguage();
  const headerRef = useReveal<HTMLDivElement>();
  const articlesRef = useRevealChildren<HTMLDivElement>(150);
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-20">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-start mb-14 reveal-up" ref={headerRef}>
          <div className="md:w-1/2">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis mb-4">
              {t.knowledge.label}
            </p>
            <h2
              className="text-near-black leading-[1.1]"
              style={{
                fontSize: "clamp(28px, 3.5vw, 44px)",
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              {t.knowledge.headline}
            </h2>
          </div>
          <div className="md:w-1/2 md:pt-6">
            {/* Serif register - editorial/Clinic */}
            <p className="text-[17px] font-light italic text-near-black leading-[1.65] font-[family-name:var(--font-cormorant)]">
              {t.knowledge.description}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6" ref={articlesRef}>
          {t.knowledge.articles.map((article, i) => (
            <div key={i} className="border border-bone-blue group reveal-child">
              {/* Cover banner */}
              <div className="aspect-[16/10] overflow-hidden">
                <Image
                  src={[
                    "/images/blog/chelated-minerals.svg",
                    "/images/blog/magnesium-comparison.svg",
                    "/images/blog/supplement-labels.svg",
                  ][i]}
                  alt={article.title}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-lapis">
                  {article.tag}
                </span>
                <h3 className="mt-3 text-[15px] font-medium text-near-black leading-snug tracking-[0.02em]">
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

/* ─── CTA — Centered like Radial's CTASection ─── */
function CTASection() {
  const { t } = useLanguage();
  const ctaRef = useReveal<HTMLDivElement>();
  return (
    <section id="contact" className="py-20 md:py-32 bg-ice">
      <div className="mx-auto flex flex-col items-center text-center max-w-2xl px-6 reveal-scale" ref={ctaRef}>
        <h2
          className="text-near-black leading-[1.1]"
          style={{
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          {t.cta.headline}
        </h2>

        <p className="mt-6 text-[18px] text-steel leading-[1.65] max-w-lg">
          {t.cta.description}
        </p>

        <form
          className="mt-10 flex flex-col sm:flex-row gap-3 w-full max-w-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder={t.cta.placeholder}
            className="flex-1 px-4 py-3 border border-bone-blue text-[15px] bg-white focus:outline-none focus:border-lapis transition-colors"
            style={{ borderRadius: 4 }}
          />
          <button
            type="submit"
            className="bg-lapis text-white px-6 py-3 text-[15px] font-medium tracking-[0.02em] hover:bg-deep-lapis transition-colors cursor-pointer whitespace-nowrap"
            style={{ borderRadius: 4 }}
          >
            {t.cta.button}
          </button>
        </form>

        <p className="mt-4 text-[13px] text-steel">{t.cta.note}</p>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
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
            <a href="#mission" className="hover:text-lapis transition-colors">
              {t.footer.links.about}
            </a>
            <a href="#contact" className="hover:text-lapis transition-colors">
              {t.footer.links.contact}
            </a>
          </nav>
        </div>

        {/* Lapis divider */}
        <div className="mt-8 h-px bg-lapis" />

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-steel">
            &copy; {new Date().getFullYear()} {withChantamLink(t.footer.copyright)}
          </p>
          <p className="text-xs text-steel">{t.footer.links.blog}</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE EXPORT ─── */
export default function LandingV3() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <HeroSection />
        <MissionSection />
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
