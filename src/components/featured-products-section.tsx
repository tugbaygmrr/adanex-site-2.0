"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { featuredProductCards, getFeaturedProductCards } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";

const featuredText = {
  tr: {
    eyebrow: "Ürünler",
    title: "Öne çıkan ürünler",
    viewAll: "Tümünü gör →",
    cardDesc:
      "ATEX uyumlu, tehlikeli alanlarda güvenli ve dayanıklı kullanım için exproof seri. Teknik şartnameniz için iletişime geçin.",
    details: "Detayları incele",
  },
  en: {
    eyebrow: "Products",
    title: "Featured products",
    viewAll: "See all →",
    cardDesc:
      "ATEX-compliant ex-proof series for safe and durable use in hazardous areas. Get in touch for your technical specification.",
    details: "View details",
  },
} as const;

const N = featuredProductCards.length;
/** Her bir karta ayrılan scroll mesafesi (vh). Daha küçük = daha hızlı geçiş, daha kısa toplam scroll. */
const SLOT_VH = 60;

function CardArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeaturedProductsSection({ locale = "tr" }: { locale?: Locale }) {
  const t = featuredText[locale];
  const STACK_CARDS = getFeaturedProductCards(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const p = total > 0 ? Math.max(0, Math.min(1, -rect.top / total)) : 0;
      setProgress(p);
    };
    const onScroll = () => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", tick);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#f6f8fa]"
      aria-labelledby="featured-products-heading"
      style={{ height: `calc(100vh + ${(N - 1) * SLOT_VH}vh)` }}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden">
        <header className="mx-auto w-full max-w-7xl shrink-0 px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#FFC600]">
                {t.eyebrow}
              </p>
              <h2
                id="featured-products-heading"
                className="mt-1.5 font-[family-name:var(--font-montserrat)] text-3xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl"
              >
                {t.title}
              </h2>
            </div>
            <Link
              href={localizeHref("/urunler", locale)}
              className="shrink-0 text-sm font-semibold text-[#778C9A] transition hover:text-[#F65F12]"
            >
              {t.viewAll}
            </Link>
          </div>
        </header>

        <div className="relative mx-auto mt-6 w-full max-w-7xl flex-1 px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
          {STACK_CARDS.map((card, i) => {
            const slideStart = i === 0 ? 0 : (i - 1) / (N - 1);
            const slideEnd = i / (N - 1);
            const local =
              i === 0
                ? 1
                : Math.max(0, Math.min(1, (progress - slideStart) / (slideEnd - slideStart)));

            const slideY = (1 - local) * 100;

            const cardsAbove = Math.max(0, progress * (N - 1) - i);
            const settle = Math.min(1, cardsAbove);
            const scale = 1 - settle * 0.04;
            const lift = settle * -8;

            return (
              <div
                key={card.title}
                className="absolute inset-x-4 inset-y-0 overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.4)] ring-1 ring-black/5 sm:inset-x-6 lg:inset-x-8"
                style={{
                  transform: `translate3d(0, calc(${slideY}% + ${lift}px), 0) scale(${scale})`,
                  zIndex: i + 1,
                  willChange: "transform",
                  transformOrigin: "center top",
                }}
              >
                <div className="grid h-full grid-cols-1 lg:grid-cols-12">
                  <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:col-span-5 lg:px-12 lg:py-12">
                    <p className="flex items-center gap-2.5 font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-[0.22em] text-[#FFC600]">
                      <span className="inline-block h-2 w-2 rotate-45 bg-[#FFC600]" />
                      {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                    </p>
                    <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-[clamp(1.55rem,3.4vw,2.4rem)] font-bold leading-[1.08] tracking-tight text-[#1e293b]">
                      {card.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#46515c]">
                      {t.cardDesc}
                    </p>
                    <Link
                      href={card.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#778C9A] transition hover:text-[#F65F12]"
                    >
                      {t.details}
                      <CardArrow className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="relative min-h-[220px] bg-slate-50 lg:col-span-7">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      priority={i === 0}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none mx-auto flex w-full max-w-7xl shrink-0 items-center justify-center gap-2 px-4 pb-6 sm:px-6 lg:px-8">
          {STACK_CARDS.map((_, i) => {
            const activeIdx = Math.min(N - 1, Math.round(progress * (N - 1)));
            return (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === activeIdx ? "w-10 bg-[#FFC600]" : "w-6 bg-slate-300/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
