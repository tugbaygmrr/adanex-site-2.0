"use client";

import Image from "next/image";
import type { ReactElement } from "react";
import {
  brandHeadlineGlow,
  brandKeywordExAtex,
} from "@/lib/brand-text";
import { getHeroCopy, getHeroSlogan } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";

/* ------------------------------------------------------------------ */
/* İkonlar — ince çizgili, currentColor                                */
/* ------------------------------------------------------------------ */

type IconProps = { className?: string };

function ShieldCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.4 7.5 9 4.3-1.6 7.5-4.4 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  );
}

function BadgeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="9" r="5.2" />
      <path d="m9 13.5-1.6 6L12 17l4.6 2.5-1.6-6" />
      <path d="m10 9 1.4 1.4L14.2 7.6" />
    </svg>
  );
}

function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.3 3.6 8.5S14.4 18.2 12 20.5C9.6 18.2 8.4 15.2 8.4 12S9.6 5.8 12 3.5Z" />
    </svg>
  );
}

function TruckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}

function HeadsetIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <path d="M4 13.5h2.2v5H5a1 1 0 0 1-1-1zM20 13.5h-2.2v5H19a1 1 0 0 0 1-1z" />
      <path d="M20 18.5v.5a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}

function BoxCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
      <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
      <path d="m9.2 11.4 1.8 1.5 3.2-3" />
    </svg>
  );
}

function ConduitIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="8" width="18" height="8" rx="2" />
      <path d="M7 8v8M11 8v8M15 8v8M19 8v8" />
    </svg>
  );
}

function BoltIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13 2 4.5 13.2h5.3L9 22l8.5-11.2h-5.3L13 2Z" />
    </svg>
  );
}

function GlandIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  );
}

function SpiralIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 8c2-2 5-2 7 0s4 2 6 0M4 12c2-2 5-2 7 0s4 2 6 0M4 16c2-2 5-2 7 0s4 2 6 0" />
    </svg>
  );
}


function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Veri                                                                */
/* ------------------------------------------------------------------ */

const heroText = {
  tr: {
    trust: [
      { title: "Uluslararası Standartlar", desc: "ATEX & IECEx uyumlu ürün gamı" },
      { title: "Hızlı Teslimat", desc: "Stoktan sevkiyat, kısa termin" },
      { title: "Teknik Destek", desc: "Uzman mühendis ekibi" },
      { title: "Güvenilir Tedarik", desc: "Sürekli stok güvencesi" },
    ],
    features: [
      "Exproof Ürünler",
      "EMT Boru Sistemleri",
      "Kablo Rakorları",
      "Spiral Boru Sistemleri",
    ],
    whyAdanex: "Neden Adanex",
    productCategories: "Ürün Kategorileri",
    viewProducts: "Ürünleri İncele",
    getQuote: "Teklif Al",
  },
  en: {
    trust: [
      { title: "International Standards", desc: "ATEX & IECEx compliant range" },
      { title: "Fast Delivery", desc: "Ex-stock shipment, short lead times" },
      { title: "Technical Support", desc: "Expert engineering team" },
      { title: "Reliable Supply", desc: "Continuous stock assurance" },
    ],
    features: [
      "Ex-Proof Products",
      "EMT Conduit Systems",
      "Cable Glands",
      "Flexible Conduit Systems",
    ],
    whyAdanex: "Why Adanex",
    productCategories: "Product Categories",
    viewProducts: "View Products",
    getQuote: "Get a Quote",
  },
} as const;

const trustIcons = [GlobeIcon, TruckIcon, HeadsetIcon, BoxCheckIcon] as const;
const featureMeta = [
  { icon: BoltIcon, code: "EX-01", href: "/urunler/exproof-urunler" },
  { icon: ConduitIcon, code: "EMT-02", href: "/urunler/emt-boru" },
  { icon: GlandIcon, code: "CG-03", href: "/urunler/kablo-rakor" },
  { icon: SpiralIcon, code: "SP-04", href: "/urunler/spiral-boru" },
] as const;

const particles = [
  { left: "14%", bottom: "22%", delay: "0s", dur: "7s", size: 4 },
  { left: "26%", bottom: "12%", delay: "1.6s", dur: "9s", size: 3 },
  { left: "38%", bottom: "30%", delay: "3.1s", dur: "8s", size: 5 },
  { left: "58%", bottom: "18%", delay: "0.8s", dur: "10s", size: 3 },
  { left: "70%", bottom: "34%", delay: "2.4s", dur: "7.5s", size: 4 },
  { left: "84%", bottom: "24%", delay: "4s", dur: "9.5s", size: 3 },
  { left: "48%", bottom: "10%", delay: "5s", dur: "8.5s", size: 4 },
] as const;

/* ------------------------------------------------------------------ */
/* Alt bileşenler                                                      */
/* ------------------------------------------------------------------ */

function HeroDescription({ text }: { text: string }) {
  const parts = text.split(/(ATEX|EMT)/g);
  return (
    <p className="mt-6 max-w-xl font-[family-name:var(--font-inter)] text-base leading-relaxed text-white/80 sm:text-[17px] [text-shadow:0_1px_3px_rgba(0,0,0,0.65)]">
      {parts.map((part, i) =>
        part === "ATEX" || part === "EMT" ? (
          <span key={`${part}-${i}`} className={brandKeywordExAtex}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </p>
  );
}

function CertBadge({
  icon: Icon,
  label,
  sub,
}: {
  icon: (p: IconProps) => ReactElement;
  label: string;
  sub: string;
}) {
  return (
    <div className="group inline-flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-md shadow-[0_8px_28px_-14px_rgba(0,0,0,0.7)] transition hover:border-[#01ACD3]/45 hover:bg-white/[0.09]">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#01ACD3]/25 to-transparent text-[#7fd6ec] ring-1 ring-inset ring-[#01ACD3]/30">
        <Icon className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[13px] font-semibold tracking-wide text-white">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8BC3D6]/80">{sub}</span>
      </span>
    </div>
  );
}

/** Köşe HUD parantezleri — cam panellerin köşelerinde */
function CornerBrackets() {
  const base = "pointer-events-none absolute h-4 w-4 border-[#01ACD3]/50";
  return (
    <>
      <span className={`${base} left-2 top-2 border-l border-t`} aria-hidden />
      <span className={`${base} right-2 top-2 border-r border-t`} aria-hidden />
      <span className={`${base} bottom-2 left-2 border-b border-l`} aria-hidden />
      <span className={`${base} bottom-2 right-2 border-b border-r`} aria-hidden />
    </>
  );
}

function TrustPanel({
  items,
  whyLabel,
}: {
  items: readonly { title: string; desc: string }[];
  whyLabel: string;
}) {
  return (
    <div className="relative adx-anim-float-slow">
      {/* dış parıltı */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-[#01ACD3]/25 via-transparent to-[#FFC600]/15 opacity-60 blur-[2px]"
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#070b12]/55 p-5 backdrop-blur-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]">
        <CornerBrackets />
        {/* başlık satırı */}
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8BC3D6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#37E0A6] adx-anim-blink" />
            {whyLabel}
          </span>
          <span className="font-mono text-[10px] tracking-widest text-white/35">SYS//TRUST</span>
        </div>

        <ul className="flex flex-col gap-2.5">
          {items.map(({ title, desc }, i) => {
            const Icon = trustIcons[i]!;
            return (
            <li
              key={title}
              className="group flex items-center gap-3.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-3 transition hover:border-[#01ACD3]/40 hover:bg-white/[0.06]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#01ACD3]/20 to-transparent text-[#7fd6ec] ring-1 ring-inset ring-white/10 transition group-hover:ring-[#01ACD3]/40">
                <Icon className="h-5 w-5" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[14px] font-semibold text-white">{title}</span>
                <span className="truncate text-[12px] text-white/55">{desc}</span>
              </span>
              <span className="ml-auto h-6 w-px bg-gradient-to-b from-transparent via-[#FFC600]/40 to-transparent" />
            </li>
            );
          })}
        </ul>

        {/* alt koordinat şeridi */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-wider text-white/35">
          <span>LAT 40.77° · LON 29.92°</span>
          <span className="text-[#8BC3D6]/70">İZMİT / KOCAELİ</span>
        </div>
      </div>
    </div>
  );
}

function FeatureStrip({
  features,
  label,
  locale,
}: {
  features: readonly string[];
  label: string;
  locale: Locale;
}) {
  return (
    <div className="relative mt-8 hidden lg:mt-10 lg:block">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9fd9ec]">
          {label}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-white/25 to-transparent" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {featureMeta.map(({ icon: Icon, code, href }, i) => (
          <a
            key={code}
            href={localizeHref(href, locale)}
            className="group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-white/25 bg-[linear-gradient(160deg,#13202e_0%,#0a121b_100%)] p-4 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/10 transition hover:-translate-y-1 hover:border-[#FFC600]/70 hover:ring-[#FFC600]/30"
          >
            {/* üst akzan çizgisi */}
            <span
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#01ACD3] to-transparent opacity-90 transition group-hover:via-[#FFC600]"
              aria-hidden
            />
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#01ACD3]/35 to-[#01ACD3]/5 text-[#8fe0f5] ring-1 ring-inset ring-[#01ACD3]/35 transition group-hover:text-[#FFC600] group-hover:ring-[#FFC600]/50">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-widest text-[#9fd9ec]/90">{code}</span>
            </div>
            <div className="flex items-end justify-between gap-2">
              <span className="text-[13.5px] font-semibold leading-snug text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.85)]">
                {features[i]}
              </span>
              <ArrowIcon className="h-4 w-4 shrink-0 -translate-x-1 text-white/40 opacity-0 transition group-hover:translate-x-0 group-hover:text-[#FFC600] group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Dekoratif mühendislik katmanı — tıklanamaz, ekran okuyucudan gizli */
function HeroDecor() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ opacity: "calc(1 - var(--hero-fade, 0))" }}
      aria-hidden
    >
      {/* mühendislik blueprint grid — yavaş kayar */}
      <div
        className="adx-anim-grid absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(123,214,236,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(123,214,236,0.5) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 35% 45%, #000 35%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 35% 45%, #000 35%, transparent 78%)",
        }}
      />

      {/* tarama çizgisi */}
      <div className="absolute inset-x-0 top-0 adx-anim-scan">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#01ACD3]/55 to-transparent" />
      </div>

      {/* sağ üst — teknik wireframe daireler + HUD */}
      <div className="absolute right-[6%] top-[14%] hidden h-64 w-64 lg:block">
        <div className="absolute inset-0 adx-anim-pulse-ring rounded-full border border-[#01ACD3]/30" />
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-[#01ACD3]">
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="100" cy="100" r="64" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 7" className="adx-anim-spin-slow" style={{ transformOrigin: "100px 100px" }} />
          <g className="adx-anim-spin-rev" style={{ transformOrigin: "100px 100px" }}>
            <circle cx="100" cy="100" r="40" fill="none" stroke="#FFC600" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="40 12" />
          </g>
          <circle cx="100" cy="100" r="3" fill="#FFC600" />
          <path d="M100 4v18M100 178v18M4 100h18M178 100h18" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        </svg>
        <span className="absolute -right-2 top-1/2 font-mono text-[9px] tracking-widest text-[#8BC3D6]/60">
          R=92.0
        </span>
      </div>

      {/* teknik koordinat etiketleri */}
      <span className="absolute left-[3%] top-[16%] hidden font-mono text-[10px] tracking-widest text-[#9fd9ec]/70 [text-shadow:0_1px_3px_rgba(0,0,0,0.7)] md:block">
        GRID // EMT-SECTOR-04
      </span>
      <span className="absolute right-[4%] bottom-[20%] hidden font-mono text-[10px] tracking-widest text-[#9fd9ec]/70 [text-shadow:0_1px_3px_rgba(0,0,0,0.7)] lg:block">
        FIG.01 — CONDUIT FLOW
      </span>

      {/* mühendislik anotasyon çizgileri */}
      <svg className="absolute left-[2%] top-[40%] hidden h-40 w-52 text-[#01ACD3] md:block" viewBox="0 0 200 160" fill="none">
        <path className="adx-anim-dash" d="M2 80h70l28 -34h60" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
        <circle cx="160" cy="46" r="3" fill="#FFC600" />
        <circle cx="2" cy="80" r="2.5" fill="currentColor" fillOpacity="0.7" />
      </svg>

      {/* parıltılı parçacıklar */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="adx-anim-particle absolute rounded-full bg-[#7fd6ec]"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.dur,
            boxShadow: "0 0 8px 2px rgba(1,172,211,0.6)",
          }}
        />
      ))}

      {/* sol köşe HUD parantezi */}
      <span className="absolute left-5 top-24 h-6 w-6 border-l border-t border-[#01ACD3]/40 sm:left-8" />
      <span className="absolute bottom-6 right-6 h-6 w-6 border-b border-r border-[#01ACD3]/40" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ana hero                                                            */
/* ------------------------------------------------------------------ */

export function HeroSection({ locale = "tr" }: { locale?: Locale }) {
  const t = heroText[locale];
  const heroCopy = getHeroCopy(locale);
  const heroSlogan = getHeroSlogan(locale);
  const productsHref = localizeHref("/urunler/kablo-rakor", locale);
  const contactHref = localizeHref("/iletisim", locale);
  return (
    <section
      className="relative z-10 flex w-full flex-1 flex-col overflow-hidden px-4 pb-8 pt-[calc(env(safe-area-inset-top)+3.75rem+1rem)] sm:px-6 sm:pb-10 sm:pt-[calc(env(safe-area-inset-top)+4.25rem+1.25rem)] lg:px-8"
      aria-label={locale === "en" ? "Intro" : "Giriş"}
    >
      {/* okunabilirlik için scrim katmanları — scroll'da video açığa çıksın diye solar */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(5,9,16,0.86)_0%,rgba(5,9,16,0.5)_40%,transparent_68%)]"
        style={{ opacity: "calc(1 - var(--hero-fade, 0))" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#05080f] via-[#05080f]/65 to-transparent"
        style={{ opacity: "calc(1 - var(--hero-fade, 0))" }}
        aria-hidden
      />

      {/* dekoratif mühendislik / HUD katmanı */}
      <HeroDecor />

      {/* video bitişinde beliren Adanex logosu (scroll outro) */}
      <div
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center [will-change:opacity,transform]"
        style={{
          opacity: "var(--hero-outro, 0)",
          transform:
            "scale(calc(0.9 + var(--hero-outro, 0) * 0.1))",
        }}
        aria-hidden
      >
        {/* okunabilirlik için yumuşak koyu hâle */}
        <div className="absolute h-[42vh] w-[64vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(3,7,14,0.55)_0%,transparent_70%)]" />
        <Image
          src="/adanex-logo.png"
          alt=""
          width={620}
          height={217}
          className="relative w-[min(78vw,460px)] [filter:brightness(0)_invert(1)_drop-shadow(0_10px_34px_rgba(0,0,0,0.6))]"
        />
      </div>

      {/* içerik — scroll ilerledikçe yukarı kalkıp solar */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center [will-change:transform,opacity]"
        style={{
          opacity: "calc(1 - var(--hero-fade, 0))",
          transform: "translate3d(0, calc(var(--hero-fade, 0) * -7vh), 0)",
        }}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* sol — başlık & CTA */}
          <div className="flex flex-col lg:col-span-7">
            {/* üst etiket */}
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFC600] adx-anim-blink" />
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#8BC3D6]">
                {heroCopy.eyebrow}
              </span>
            </div>

            <h1 className="max-w-[18ch] font-[family-name:var(--font-montserrat)] text-[clamp(2.25rem,5.2vw,4.15rem)] font-bold leading-[1.05] tracking-[-0.025em] text-balance">
              <span className="text-white [text-shadow:0_2px_22px_rgba(0,0,0,0.55)]">
                {heroSlogan.lead}
              </span>{" "}
              <span className={`text-[#FFC600] ${brandHeadlineGlow}`}>
                {heroSlogan.accent}
              </span>
            </h1>

            <HeroDescription text={heroCopy.description} />

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={productsHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#FFC600] px-7 text-sm font-semibold text-[#0f172a] shadow-[0_10px_32px_-10px_rgba(255,198,0,0.6)] ring-1 ring-black/10 transition hover:brightness-110 active:scale-[0.98] sm:h-[52px] sm:px-8 sm:text-[15px]"
              >
                {t.viewProducts}
                <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href={contactHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-7 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/10 active:scale-[0.98] sm:h-[52px] sm:px-8 sm:text-[15px]"
              >
                {t.getQuote}
              </a>
            </div>

            {/* sertifika rozetleri */}
            <div className="mt-9 flex flex-wrap gap-3">
              <CertBadge icon={ShieldCheckIcon} label="ATEX Certified" sub="2014/34/EU" />
              <CertBadge icon={BadgeIcon} label="IECEx Approved" sub="IEC 60079" />
            </div>
          </div>

          {/* sağ — cam trust paneli */}
          <div className="hidden lg:col-span-5 lg:block">
            <TrustPanel items={t.trust} whyLabel={t.whyAdanex} />
          </div>
        </div>

        {/* alt — ürün kategorileri şeridi */}
        <FeatureStrip features={t.features} label={t.productCategories} locale={locale} />
      </div>
    </section>
  );
}
