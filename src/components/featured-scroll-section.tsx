"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { featuredProductCards, getFeaturedProductCards } from "@/lib/site";
import type { Locale } from "@/i18n/config";

const YELLOW = "#FFC600";

const featuredText = {
  tr: {
    eyebrow: "Öne Çıkan Ürünler",
    headline: "Endüstriyel çözümlerde güç, güven ve performans.",
    description:
      "Patlayıcı ortamlarda güvenliği sağlayan, yüksek performanslı ve sertifikalı ürünlerimizle endüstriyel projelerinize değer katıyoruz.",
  },
  en: {
    eyebrow: "Featured Products",
    headline: "Power, trust and performance in industrial solutions.",
    description:
      "We add value to your industrial projects with our high-performance, certified products that ensure safety in explosive atmospheres.",
  },
} as const;

// Ürünler adanex.com.tr "Öne Çıkan Ürünler"den; görseller saydam PNG'ye işlendi (public/products/featured/).
function buildProducts(locale: Locale) {
  return getFeaturedProductCards(locale).map((p, i) => {
    const n = String(i + 1).padStart(2, "0");
    return { n, title: p.title, img: `/products/featured/feat-${n}.png`, href: p.href };
  });
}

const N = featuredProductCards.length;
/** Her ürün için ~bu kadar viewport scroll (tempo). Yüksek = daha yavaş. */
const VH_PER_ITEM = 36;

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function FeaturedScrollSection({ locale = "tr" }: { locale?: Locale }) {
  const t = featuredText[locale];
  const products = buildProducts(locale);
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLElement>(null);

  // Pinli iz: scroll ilerlemesi doğrudan aktif ürünü belirler (0 → N-1).
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const rect = t.getBoundingClientRect();
      const range = Math.max(t.offsetHeight - window.innerHeight, 1);
      const p = Math.min(1, Math.max(0, -rect.top / range));
      setActive(Math.min(N - 1, Math.floor(p * N)));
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

  const activeProduct = products[active];

  return (
    <section
      ref={trackRef}
      className="relative bg-white"
      style={{ minHeight: `${100 + N * VH_PER_ITEM}vh` }}
      aria-labelledby="featured-heading"
    >
      <div className="sticky top-0 flex min-h-[100svh] items-center overflow-hidden pt-[4.5rem]">
        {/* ince teknik grid — %3 */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
          aria-hidden
        />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          {/* ---- SOL — metin + morph görsel ---- */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span className="h-px w-9" style={{ backgroundColor: YELLOW }} />
              <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#778C9A]">
                {t.eyebrow}
              </span>
            </div>

            <h2
              id="featured-heading"
              className="mt-5 max-w-[15ch] font-[family-name:var(--font-montserrat)] text-[clamp(1.55rem,2.8vw,2.35rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A]"
            >
              {t.headline}
            </h2>

            <p className="mt-4 hidden max-w-md text-[15px] leading-relaxed text-[#5c6c7d] sm:block sm:text-base">
              {t.description}
            </p>

            <div className="relative mt-6 h-[clamp(180px,30vh,330px)] w-full overflow-hidden rounded-[32px] border border-slate-200/70 bg-gradient-to-b from-white to-slate-100 shadow-[0_40px_80px_-40px_rgba(15,23,42,0.35)]">
              {products.map((p, i) => (
                <Image
                  key={p.n}
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  loading="eager"
                  className={`object-contain p-5 transition-all duration-500 ease-out ${
                    i === active ? "scale-100 opacity-100" : "scale-95 opacity-0"
                  }`}
                  draggable={false}
                />
              ))}

              <span className="absolute bottom-4 right-6 font-[family-name:var(--font-montserrat)] text-[clamp(2.4rem,6vw,4rem)] font-bold leading-none text-[#0F172A]/[0.07]">
                {activeProduct.n}
              </span>
            </div>

            {/* mobil — aktif ürün adı + ilerleme noktaları */}
            <div className="mt-5 lg:hidden">
              <Link
                href={activeProduct.href}
                className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-lg font-bold leading-snug text-[#0F172A]"
              >
                {activeProduct.title}
                <ArrowIcon className="h-4 w-4 shrink-0 text-[#FFC600]" />
              </Link>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {products.map((p, i) => (
                  <span
                    key={p.n}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                      width: i === active ? 26 : 10,
                      backgroundColor: i === active ? YELLOW : "#e2e8f0",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ---- SAĞ — sabit liste, aktif vurgulanır ---- */}
          <div className="hidden flex-col justify-between lg:flex">
            {products.map((p, i) => {
              const isActive = i === active;
              return (
                <Link
                  key={p.n}
                  href={p.href}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex items-center gap-5 rounded-2xl px-4 py-4 text-left transition-all duration-300 sm:gap-6 ${
                    isActive ? "bg-slate-50" : "bg-transparent"
                  }`}
                >
                  <span
                    className="absolute left-0 top-1/2 w-[3px] -translate-y-1/2 rounded-full transition-all duration-300"
                    style={{ height: isActive ? "58%" : "0%", backgroundColor: YELLOW }}
                    aria-hidden
                  />
                  <span
                    className={`font-[family-name:var(--font-montserrat)] font-bold leading-none tracking-tight transition-all duration-300 ${
                      isActive ? "text-[1.9rem] text-[#0F172A]" : "text-[1.5rem] text-slate-300"
                    }`}
                  >
                    {p.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block font-[family-name:var(--font-montserrat)] font-bold leading-snug tracking-[-0.01em] line-clamp-2 transition-all duration-300 ${
                        isActive ? "text-[1.25rem] text-[#0F172A]" : "text-[1.05rem] text-slate-400"
                      }`}
                    >
                      {p.title}
                    </span>
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive ? "bg-[#0F172A] text-white" : "bg-transparent text-slate-300"
                    }`}
                  >
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
