"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { productCategories, site } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";

const uploads = `${site.origin}/wp-content/uploads`;

const showcaseText = {
  tr: {
    eyebrow: "Ürünler",
    title: "Ürün gruplarımız",
    desc: "Proje ve tedarik için ürün gamımızı inceleyin.",
    viewAll: "Tümünü gör",
    featured: "Öne çıkan",
    details: "Detayları incele",
    carouselLabel: "Ürün grupları",
    focus: "odakla",
    slide: (n: number) => `Slayt ${n}`,
    prev: "Önceki",
    next: "Sonraki",
    features: [
      { label: "Yüksek Güvenlik", sub: "Exproof sertifikalı güvenli ürünler" },
      { label: "Sertifikalı Kalite", sub: "Uluslararası standartlara uygun" },
      { label: "Uzun Ömürlü", sub: "Dayanıklı ve uzun ömürlü çözümler" },
      { label: "Uzman Destek", sub: "Satış öncesi ve sonrası teknik destek" },
    ],
  },
  en: {
    eyebrow: "Products",
    title: "Our product groups",
    desc: "Explore our product range for your projects and procurement.",
    viewAll: "See all",
    featured: "Featured",
    details: "View details",
    carouselLabel: "Product groups",
    focus: "focus",
    slide: (n: number) => `Slide ${n}`,
    prev: "Previous",
    next: "Next",
    features: [
      { label: "High Safety", sub: "Ex-proof certified, safe products" },
      { label: "Certified Quality", sub: "Compliant with international standards" },
      { label: "Long Lasting", sub: "Durable and long-lasting solutions" },
      { label: "Expert Support", sub: "Pre- and post-sales technical support" },
    ],
  },
} as const;

type Item = {
  readonly title: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly href: string;
  readonly image: string;
  readonly featured: boolean;
};

const items: readonly Item[] = [
  {
    ...productCategories[1],
    shortTitle: "Exproof Elektrik",
    image: `${uploads}/2025/11/exproof-urunler.png`,
    featured: true,
  },
  {
    ...productCategories[0],
    shortTitle: "Kablo Rakor",
    image: `${uploads}/2025/11/kablo-rakor-aksesuarlari.png`,
    featured: false,
  },
  {
    ...productCategories[2],
    shortTitle: "EMT Boru",
    image: `${uploads}/2025/11/emt-boru-aksesuarlari.png`,
    featured: false,
  },
  {
    ...productCategories[3],
    shortTitle: "Spiral Boru",
    image: `${uploads}/2025/11/spiral-boru-aksesuarlari.png`,
    featured: false,
  },
  {
    ...productCategories[4],
    shortTitle: "Gemi Malzemeleri",
    image: `${uploads}/2025/11/gemi-malzemeleri.png`,
    featured: false,
  },
  {
    ...productCategories[5],
    shortTitle: "Hareketli Kanallar",
    image: `${uploads}/2025/11/hareketli-kablo-kanallari.png`,
    featured: false,
  },
  {
    ...productCategories[6],
    shortTitle: "Exproof Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.56.jpeg`,
    featured: false,
  },
];

const STEP = 120;
const DRAG_THRESHOLD = 8;

function wrap(i: number, n: number) {
  return ((i % n) + n) % n;
}

/** Açıyı en kısa yay olacak şekilde [-180, 180) aralığına indir. */
function shortestAngle(deg: number) {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

function CardArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NavArrow({ dir, className }: { dir: "left" | "right"; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldFeatureIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3 4 5.5v5.7C4 16.3 7.4 20.3 12 21.5c4.6-1.2 8-5.2 8-10.3V5.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m9 12 2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BadgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
      <path d="m8 14-2 7 6-3 6 3-2-7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m9.5 9 1.8 1.8L15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 14v-2a8 8 0 1 1 16 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1zM17 20a4 4 0 0 1-4 4h-1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const featureIcons: ReadonlyArray<(p: { className?: string }) => ReactNode> = [
  ShieldFeatureIcon,
  BadgeIcon,
  ClockIcon,
  HeadsetIcon,
];

function Card({ item, active, t }: { item: Item; active: boolean; t: (typeof showcaseText)[Locale] }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-3xl border bg-white shadow-[0_22px_60px_-24px_rgba(15,23,42,0.25)] transition-colors duration-300 ${
        active
          ? "border-[#FFC600]/60 shadow-[0_28px_72px_-22px_rgba(255,198,0,0.45)]"
          : "border-slate-200/80"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          active ? "h-[48%]" : "h-[58%]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-contain p-6"
          sizes="(min-width: 1024px) 360px, 80vw"
          draggable={false}
        />
        {active ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFC600] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0f172a] shadow-[0_6px_18px_-6px_rgba(255,198,0,0.55)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0f172a]" />
            {t.featured}
          </span>
        ) : null}
      </div>

      <div
        className={`flex flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6 ${
          active ? "h-[52%]" : "h-[42%]"
        }`}
      >
        <h3
          className={`font-[family-name:var(--font-montserrat)] font-bold leading-tight tracking-tight text-[#0f172a] ${
            active ? "text-[clamp(1.05rem,2.2vw,1.3rem)]" : "text-base"
          }`}
        >
          {item.title}
        </h3>
        {active ? (
          <>
            <p className="mt-2 text-[13px] leading-relaxed text-[#5c6c7d]">
              {item.description}
            </p>
            <div className="mt-auto pt-3">
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#778C9A] transition hover:text-[#FFC600]"
                onClick={(e) => e.stopPropagation()}
              >
                {t.details}
                <CardArrow className="h-4 w-4" />
              </Link>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function ProductsScrollShowcase({ locale = "tr" }: { locale?: Locale }) {
  const t = showcaseText[locale];
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [step, setStep] = useState(STEP);
  const [radius, setRadius] = useState(320);
  const dragStartRef = useRef<{ x: number; active: number; pointerId: number } | null>(null);
  const draggedRef = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const n = items.length;

  const goTo = useCallback((i: number) => setActive(wrap(i, n)), [n]);

  useEffect(() => {
    const update = () => {
      const w = trackRef.current?.clientWidth ?? 0;
      if (w < 480) {
        setStep(90);
        setRadius(210);
      } else if (w < 768) {
        setStep(110);
        setRadius(260);
      } else if (w < 1100) {
        setStep(120);
        setRadius(300);
      } else {
        setStep(140);
        setRadius(340);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(active + 1);
      else if (e.key === "ArrowLeft") goTo(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, goTo]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, active, pointerId: e.pointerId };
    draggedRef.current = false;
    setIsDragging(true);
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = dragStartRef.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > DRAG_THRESHOLD) draggedRef.current = true;
    setDrag(dx);
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = dragStartRef.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const indexDelta = Math.round(-dx / step);
    goTo(s.active + indexDelta);
    setDrag(0);
    dragStartRef.current = null;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(s.pointerId);
    } catch {
      /* noop */
    }
    setTimeout(() => {
      draggedRef.current = false;
    }, 100);
  };

  const visualActive = active + (-drag / step);

  return (
    <section
      className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20"
      aria-labelledby="products-showcase-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end sm:gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFC600]">
              {t.eyebrow}
            </p>
            <h2
              id="products-showcase-heading"
              className="mt-2 font-[family-name:var(--font-montserrat)] text-[clamp(2rem,4.4vw,2.75rem)] font-bold tracking-tight text-[#0f172a]"
            >
              {t.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5c6c7d] sm:text-base">
              {t.desc}
            </p>
          </div>
          <Link
            href={localizeHref("/urunler", locale)}
            className="inline-flex items-center gap-2 rounded-full border border-[#FFC600]/40 bg-white px-5 py-2.5 text-sm font-semibold text-[#778C9A] shadow-[0_8px_24px_-12px_rgba(255,198,0,0.45)] transition hover:border-[#FFC600] hover:text-[#FFC600]"
          >
            {t.viewAll}
            <CardArrow className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div
        ref={trackRef}
        className="relative mx-auto mt-12 h-[440px] w-full max-w-7xl px-4 sm:h-[480px] sm:px-6 lg:h-[520px] lg:px-8"
        style={{ perspective: "1600px" }}
      >
        <div
          className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.carouselLabel}
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((item, i) => {
            const anglePerItem = 360 / n;
            const rawAngle = (i - visualActive) * anglePerItem;
            const angle = shortestAngle(rawAngle);
            const abs = Math.abs(angle);

            if (abs > 105) return null;

            const opacity = Math.max(0.15, 1 - abs / 130);
            const activeIdx = wrap(Math.round(visualActive), n);
            const isActive = activeIdx === i;
            const z = 200 - Math.round(abs);

            return (
              <div
                key={item.title}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: 280,
                  height: 400,
                  marginLeft: -140,
                  marginTop: -200,
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                  transition: isDragging
                    ? "none"
                    : "transform 520ms cubic-bezier(.22,.8,.25,1), opacity 280ms",
                  zIndex: z,
                  opacity,
                  pointerEvents: abs < 50 ? "auto" : "none",
                }}
                aria-hidden={!isActive}
              >
                <button
                  type="button"
                  className="block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC600] focus-visible:ring-offset-2"
                  onClick={(e) => {
                    if (draggedRef.current) {
                      e.preventDefault();
                      return;
                    }
                    if (!isActive) goTo(i);
                  }}
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`${item.title}${isActive ? "" : ` — ${t.focus}`}`}
                >
                  <Card item={item} active={isActive} t={t} />
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="absolute left-2 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFC600]/40 bg-white text-[#0f172a] shadow-[0_10px_28px_-12px_rgba(15,23,42,0.3)] transition hover:border-[#FFC600] hover:text-[#FFC600] sm:left-4"
          onClick={() => goTo(active - 1)}
          aria-label={t.prev}
        >
          <NavArrow dir="left" className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="absolute right-2 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFC600]/40 bg-white text-[#0f172a] shadow-[0_10px_28px_-12px_rgba(15,23,42,0.3)] transition hover:border-[#FFC600] hover:text-[#FFC600] sm:right-4"
          onClick={() => goTo(active + 1)}
          aria-label={t.next}
        >
          <NavArrow dir="right" className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-center gap-3 px-4 sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className={`group relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 bg-white transition sm:h-16 sm:w-16 ${
              i === active
                ? "border-[#FFC600] shadow-[0_0_0_4px_rgba(255,198,0,0.18)]"
                : "border-slate-200 hover:border-[#FFC600]/60"
            }`}
            onClick={() => goTo(i)}
            aria-label={item.shortTitle}
            aria-current={i === active}
          >
            <Image
              src={item.image}
              alt=""
              fill
              className="object-contain p-1.5"
              sizes="64px"
              draggable={false}
            />
          </button>
        ))}
      </div>

      <div className="mx-auto mt-5 flex max-w-7xl items-center justify-center gap-2 px-4 sm:px-6 lg:px-8">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-10 bg-[#FFC600]" : "w-6 bg-slate-200 hover:bg-slate-300"
            }`}
            onClick={() => goTo(i)}
            aria-label={t.slide(i + 1)}
          />
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 rounded-2xl border border-[#FFC600]/25 bg-gradient-to-br from-white to-[#FFC600]/[0.04] p-5 shadow-[0_12px_36px_-22px_rgba(255,198,0,0.5)] sm:grid-cols-2 sm:gap-6 sm:p-6 lg:grid-cols-4">
          {t.features.map(({ label, sub }, fi) => {
            const Icon = featureIcons[fi];
            return (
            <div key={label} className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFC600] to-[#FFC600]/40 text-[#778C9A] ring-1 ring-[#FFC600]/40">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-[#0f172a] sm:text-sm">{label}</p>
                <p className="mt-0.5 text-xs leading-snug text-[#5c6c7d]">{sub}</p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
