"use client";

import { useEffect, useRef } from "react";
import {
  HeroScrollCanvasBackdrop,
  scrollProgressForStickyTrack,
} from "@/components/hero-scroll-canvas";
import { brandKeywordExAtex } from "@/lib/brand-text";
import { localizeHref, type Locale } from "@/i18n/config";

const FRAMES = { basePath: "/videos/explosive-frames", frameCount: 361 };

type IconProps = { className?: string };

function DiamondMark({ className }: IconProps) {
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 rotate-45 rounded-[2px] bg-gradient-to-br from-[#FFC600] via-[#01ACD3] to-[#FFC600] shadow-sm ring-1 ring-white/30 sm:h-[18px] sm:w-[18px] ${className ?? ""}`}
      aria-hidden
    />
  );
}

function CertIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="9" r="5.2" />
      <path d="m9 13.5-1.6 6L12 17l4.6 2.5-1.6-6" />
      <path d="m10 9 1.4 1.4L14.2 7.6" />
    </svg>
  );
}
function SafetyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 5 6v6c0 4.4 3 7.2 7 8.4 4-1.2 7-4 7-8.4V6l-7-3Z" />
      <path d="M12 8v4M12 15.5v.01" />
    </svg>
  );
}
function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.4 2" />
    </svg>
  );
}
function HeadsetIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <path d="M4 13.5h2.2v5H5a1 1 0 0 1-1-1zM20 13.5h-2.2v5H19a1 1 0 0 0 1-1z" />
      <path d="M20 18.5v.5a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}

const trustIcons = [CertIcon, SafetyIcon, ClockIcon, HeadsetIcon] as const;

const explosiveText = {
  tr: {
    badge: "Patlayıcı Ortamlarda Güvenlik",
    headline: ["Patlayıcı ortamlarda", "maksimum", "güvenlik", "sunuyoruz."],
    aboutBtn: "Hakkımızda",
    certsBtn: "Sertifikalar",
    trust: [
      "ATEX & IECEx Sertifikalı Ürünler",
      "Yüksek Güvenlik",
      "Uzun Ömürlü Kullanım",
      "7/24 Teknik Destek",
    ],
  },
  en: {
    badge: "Safety in Explosive Atmospheres",
    headline: ["We provide", "maximum", "safety", "in explosive atmospheres."],
    aboutBtn: "About Us",
    certsBtn: "Certificates",
    trust: [
      "ATEX & IECEx Certified Products",
      "High Safety",
      "Long Service Life",
      "24/7 Technical Support",
    ],
  },
} as const;

const sparks = [
  { left: "58%", top: "70%", d: "0s", dur: "6s", s: 4 },
  { left: "66%", top: "82%", d: "1.1s", dur: "7.5s", s: 3 },
  { left: "72%", top: "60%", d: "2.4s", dur: "6.5s", s: 5 },
  { left: "80%", top: "76%", d: "0.6s", dur: "8s", s: 3 },
  { left: "63%", top: "88%", d: "3.2s", dur: "7s", s: 4 },
  { left: "86%", top: "64%", d: "1.8s", dur: "8.5s", s: 3 },
  { left: "76%", top: "90%", d: "4s", dur: "6.8s", s: 4 },
] as const;

/** Sinematik mühendislik / HUD katmanı — içerikle birlikte scroll'da solar. */
function CinematicDecor() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      style={{ opacity: "calc(1 - var(--exp-fade, 0))" }}
      aria-hidden
    >
      {/* blueprint grid */}
      <div
        className="adx-anim-grid absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,198,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,198,0,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 25%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, #000 25%, transparent 80%)",
        }}
      />
      <div className="absolute inset-x-0 top-[14%] h-px bg-gradient-to-r from-transparent via-[#FFC600]/30 to-transparent" />
      <div className="absolute left-[6%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#FFC600]/15 to-transparent" />

      <span className="absolute left-[5%] top-[12%] hidden font-mono text-[10px] tracking-widest text-[#FFC600]/55 [text-shadow:0_1px_3px_rgba(0,0,0,0.8)] md:block">
        ZONE // EX-1 · IIC
      </span>
      <span className="absolute right-[5%] top-[16%] hidden font-mono text-[10px] tracking-widest text-[#8BC3D6]/60 [text-shadow:0_1px_3px_rgba(0,0,0,0.8)] lg:block">
        LAT 40.77° · LON 29.92°
      </span>
      <span className="absolute right-[6%] bottom-[24%] hidden font-mono text-[10px] tracking-widest text-[#FFC600]/55 [text-shadow:0_1px_3px_rgba(0,0,0,0.8)] lg:block">
        FIG.02 — HAZARDOUS AREA
      </span>

      <span className="absolute left-5 top-24 h-6 w-6 border-l border-t border-[#FFC600]/35 sm:left-8" />
      <span className="absolute bottom-28 right-6 h-6 w-6 border-b border-r border-[#01ACD3]/35" />

      {sparks.map((p, i) => (
        <span
          key={i}
          className="adx-anim-particle absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.s,
            height: p.s,
            background: "#ffae5c",
            animationDelay: p.d,
            animationDuration: p.dur,
            boxShadow: "0 0 10px 3px rgba(255,140,40,0.65)",
          }}
        />
      ))}
    </div>
  );
}

export function ExplosiveEnvSection({ locale = "tr" }: { locale?: Locale }) {
  const t = explosiveText[locale];
  const trackRef = useRef<HTMLElement>(null);

  // Sticky-pin iz + canvas kare scrub (hero ile aynı, pürüzsüz). Scroll ilerlemesi → --exp-fade.
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const p = scrollProgressForStickyTrack(t);
      t.style.setProperty("--exp-fade", String(Math.min(1, p / 0.42)));
    };
    const onScroll = () => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      className="relative bg-[#05070d]"
      style={{ minHeight: "200vh" }}
      aria-labelledby="explosive-heading"
    >
      <div className="sticky top-0 z-[1] flex min-h-[100dvh] w-full shrink-0 flex-col overflow-hidden">
        {/* ---- canvas kare arka plan (scroll'la sürülür) + sinematik scrim ---- */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <HeroScrollCanvasBackdrop
            trackRef={trackRef}
            basePath={FRAMES.basePath}
            frameCount={FRAMES.frameCount}
            prefersReducedMotion={false}
          />
          {/* karartma scrim'leri — içerikle birlikte solar (temiz video açığa çıkar) */}
          <div
            className="absolute inset-0 bg-[linear-gradient(95deg,rgba(5,8,16,0.9)_0%,rgba(5,8,16,0.55)_42%,rgba(5,8,16,0.2)_70%,transparent_100%)]"
            style={{ opacity: "calc(1 - var(--exp-fade, 0))" }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#05070d] via-[#05070d]/70 to-transparent"
            style={{ opacity: "calc(1 - var(--exp-fade, 0))" }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_42%_at_72%_82%,rgba(255,110,30,0.32),transparent_62%)] mix-blend-screen" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_20%,rgba(1,172,211,0.12),transparent_60%)]" />
        </div>

        {/* ---- HUD / blueprint (scroll'da solar) ---- */}
        <CinematicDecor />

        {/* ---- ana içerik — scroll'la yukarı kalkıp solar ---- */}
        <div
          className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-4 pb-6 pt-20 [will-change:transform,opacity] sm:px-6 sm:pt-24 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-8 lg:pt-28"
          style={{
            opacity: "calc(1 - var(--exp-fade, 0))",
            transform: "translate3d(0, calc(var(--exp-fade, 0) * -8vh), 0)",
          }}
        >
          {/* sol — metin */}
          <div className="flex flex-col justify-center lg:col-span-8 xl:col-span-7">
            <p className="flex items-center gap-2.5">
              <DiamondMark />
              <span className="rounded-full border border-[#FFC600]/30 bg-[#FFC600]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFD24A] backdrop-blur-sm">
                {t.badge}
              </span>
            </p>

            <h2
              id="explosive-heading"
              className="mt-6 max-w-[20ch] font-[family-name:var(--font-montserrat)] text-[clamp(2rem,4.8vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-balance"
            >
              <span className="text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.6)]">
                {t.headline[0]}
              </span>{" "}
              <span className="text-[#FFC600] [text-shadow:0_0_22px_rgba(255,198,0,0.45)]">
                {t.headline[1]}
              </span>{" "}
              <span className="text-[#FFC600] [text-shadow:0_0_22px_rgba(255,198,0,0.45)]">
                {t.headline[2]}
              </span>{" "}
              <span className="text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.6)]">
                {t.headline[3]}
              </span>
            </h2>

            <p className="mt-6 max-w-xl font-[family-name:var(--font-inter)] text-[15px] leading-relaxed text-white/82 sm:text-base [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">
              {locale === "en" ? (
                <>
                  <span className={brandKeywordExAtex}>Ex / ATEX</span> compliant ex-proof equipment,{" "}
                  <span className={brandKeywordExAtex}>EMT</span> conduit, cable glands and flexible conduit
                  deliver a safe electrical infrastructure in hazardous areas.
                </>
              ) : (
                <>
                  <span className={brandKeywordExAtex}>Ex / ATEX</span> uyumlu exproof ekipman,{" "}
                  <span className={brandKeywordExAtex}>EMT</span> boru, kablo rakoru ve spiral boru ile
                  tehlikeli alanlarda güvenli elektrik altyapısı sunuyoruz.
                </>
              )}
            </p>
            <p className="mt-3 max-w-xl font-[family-name:var(--font-inter)] text-[15px] leading-relaxed text-white/70 sm:text-base [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]">
              {locale === "en"
                ? "With our long-lasting product range for outdoor and heavy industrial conditions, we provide reliable supply and technical support."
                : "Dış saha ve ağır endüstriyel koşullarda uzun ömürlü ürün gamımızla güvenilir tedarik ve teknik destek sağlıyoruz."}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={localizeHref("/hakkimizda", locale)}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#FFC600] px-7 text-sm font-semibold text-[#0f172a] shadow-[0_12px_34px_-10px_rgba(255,198,0,0.6)] ring-1 ring-black/10 transition hover:brightness-110 active:scale-[0.98] sm:h-[52px] sm:px-8 sm:text-[15px]"
              >
                {t.aboutBtn}
              </a>
              <a
                href={localizeHref("/sertifikalar", locale)}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.07] px-7 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/45 hover:bg-white/12 active:scale-[0.98] sm:h-[52px] sm:px-8 sm:text-[15px]"
              >
                {t.certsBtn}
              </a>
            </div>
          </div>

        </div>

        {/* ---- alt yüzen trust paneli ---- */}
        <div
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 [will-change:opacity] sm:px-6 lg:px-8 lg:pb-10"
          style={{ opacity: "calc(1 - var(--exp-fade, 0))" }}
        >
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#070b12]/55 px-4 py-4 backdrop-blur-xl shadow-[0_30px_70px_-30px_rgba(0,0,0,0.85)] sm:px-6">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
              {t.trust.map((label, i) => {
                const Icon = trustIcons[i]!;
                return (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#01ACD3]/20 to-transparent text-[#7fd6ec] ring-1 ring-inset ring-white/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[12.5px] font-semibold leading-tight text-white/90 sm:text-[13px]">
                    {label}
                  </span>
                </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
