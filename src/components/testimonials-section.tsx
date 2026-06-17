"use client";

import { useEffect, useRef, useState } from "react";
import { getTestimonials, testimonials } from "@/lib/site";
import type { Locale } from "@/i18n/config";

const YELLOW = "#FFC600";

const testimonialsText = {
  tr: {
    eyebrow: "Referanslar",
    headlineLead: "Müşterilerimiz ",
    headlineAccent: "Ne Diyor?",
    description:
      "Sunduğumuz çözümler ve sağladığımız teknik destekle müşterilerimizin projelerine değer katmaktan gurur duyuyoruz.",
    verified: "Doğrulanmış müşteri yorumu",
    prev: "Önceki",
    next: "Sonraki",
    view: "görünüm",
  },
  en: {
    eyebrow: "References",
    headlineLead: "What Our ",
    headlineAccent: "Customers Say",
    description:
      "We are proud to add value to our customers' projects with the solutions we offer and the technical support we provide.",
    verified: "Verified customer review",
    prev: "Previous",
    next: "Next",
    view: "view",
  },
} as const;

type IconProps = { className?: string };

function QuoteIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" className={className} aria-hidden>
      <path d="M20 12c-6.6 0-12 5.4-12 12v12h12V24h-6c0-3.3 2.7-6 6-6V12Zm20 0c-6.6 0-12 5.4-12 12v12h12V24h-6c0-3.3 2.7-6 6-6V12Z" opacity="0.18" />
    </svg>
  );
}
function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="m12 2.5 2.95 5.98 6.6.96-4.77 4.65 1.13 6.57L12 17.6l-5.9 3.1 1.13-6.57L2.45 9.44l6.6-.96L12 2.5Z" />
    </svg>
  );
}
function ChevronLeft({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}
function ChevronRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
function ShieldCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.4 7.5 9 4.3-1.6 7.5-4.4 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const N = testimonials.length;

/** Arka plan dekoru — blueprint, ATEX altıgen filigranı, grid, noktalar. */
function Decor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
      />
      {/* ATEX altıgen filigranı */}
      <svg className="adx-anim-float-slow absolute -right-10 top-16 h-72 w-72 text-[#0F172A]/[0.035]" viewBox="0 0 200 200" fill="none">
        <path d="M100 8 170 50v100l-70 42-70-42V50z" stroke="currentColor" strokeWidth="2" />
        <path d="M100 40 142 64v72l-42 24-42-24V64z" stroke="currentColor" strokeWidth="2" />
        <text x="100" y="118" textAnchor="middle" fontSize="56" fontWeight="800" fill="currentColor" fontFamily="Montserrat, sans-serif">Ex</text>
      </svg>
      {/* ince kavisli mühendislik çizgisi */}
      <svg className="absolute inset-x-0 top-1/3 h-40 w-full text-[#FFC600]/[0.06]" viewBox="0 0 1200 160" fill="none" preserveAspectRatio="none">
        <path d="M0 120 C 300 20, 900 20, 1200 120" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function TestimonialsSection({ locale = "tr" }: { locale?: Locale }) {
  const tx = testimonialsText[locale];
  const items = getTestimonials(locale);
  const [index, setIndex] = useState(0);
  const [dims, setDims] = useState({ cardW: 0, visible: 1 });
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      const el = viewportRef.current;
      if (!el) return;
      const w = el.clientWidth;
      const visible = w >= 1024 ? 3 : w >= 640 ? 2 : 1;
      setDims({ cardW: w / visible, visible });
      setIndex((i) => Math.min(i, Math.max(0, N - visible)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const maxIndex = Math.max(0, N - dims.visible);
  const go = (dir: number) =>
    setIndex((i) => Math.min(maxIndex, Math.max(0, i + dir)));

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28" aria-labelledby="testimonials-heading">
      <Decor />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* başlık */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#778C9A]">
              {tx.eyebrow}
            </span>
            <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
          </div>
          <h2
            id="testimonials-heading"
            className="mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(1.9rem,3.8vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.02em]"
          >
            <span className="text-[#0F172A]">{tx.headlineLead}</span>
            <span style={{ color: YELLOW }}>{tx.headlineAccent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-base">
            {tx.description}
          </p>
        </div>

        {/* carousel */}
        <div className="relative mt-14">
          <div ref={viewportRef} className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translate3d(${-index * dims.cardW}px,0,0)` }}
            >
              {items.map((t) => (
                <div
                  key={t.name}
                  className="shrink-0 px-3 pb-4"
                  style={{ width: dims.cardW || undefined }}
                >
                  <article className="group flex h-full flex-col rounded-[28px] border border-[#E5E7EB] bg-white p-7 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1.5 hover:border-[#FFC600]/40 hover:shadow-[0_28px_64px_-28px_rgba(15,23,42,0.3)] sm:p-8">
                    <QuoteIcon className="h-10 w-10 text-[#0F172A]" />

                    <div className="mt-2 flex gap-0.5 text-[#FFC600]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <StarIcon key={s} className="h-4 w-4" />
                      ))}
                    </div>

                    <p className="mt-4 flex-1 text-[14.5px] leading-relaxed text-[#475569]">
                      {t.text}
                    </p>

                    <div className="mt-6 h-px w-full bg-[#E5E7EB]" />

                    <div className="mt-5 flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[13px] font-bold text-white">
                        {initials(t.name)}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold leading-tight text-[#0F172A]">
                          {t.name}
                        </span>
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-[#778C9A]">
                          <ShieldCheckIcon className="h-3.5 w-3.5 text-[#01ACD3]" />
                          {tx.verified}
                        </span>
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* oklar */}
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label={tx.prev}
            className="absolute -left-2 top-[42%] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#0F172A] shadow-[0_10px_30px_-12px_rgba(15,23,42,0.3)] transition hover:border-[#FFC600] hover:text-[#FFC600] disabled:opacity-35 disabled:hover:border-[#E5E7EB] disabled:hover:text-[#0F172A] lg:-left-5"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={index >= maxIndex}
            aria-label={tx.next}
            className="absolute -right-2 top-[42%] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#0F172A] shadow-[0_10px_30px_-12px_rgba(15,23,42,0.3)] transition hover:border-[#FFC600] hover:text-[#FFC600] disabled:opacity-35 disabled:hover:border-[#E5E7EB] disabled:hover:text-[#0F172A] lg:-right-5"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* pagination */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}. ${tx.view}`}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 26 : 8,
                  backgroundColor: i === index ? YELLOW : "#E5E7EB",
                }}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
