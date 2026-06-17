"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getCategories } from "@/lib/products";
import { localizeHref, type Locale } from "@/i18n/config";

/* ------------------------------------------------------------------ */
/* İkonlar                                                             */
/* ------------------------------------------------------------------ */

type IconProps = { className?: string };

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
function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  );
}
/* ------------------------------------------------------------------ */
/* Veri                                                                */
/* ------------------------------------------------------------------ */

// Sitedeki gerçek 7 ürün kategorisi. Başlık + link: site.ts productCategories.
// Açıklamalar ve görseller adanex.com.tr kategori bölümünden birebir (görseller saydam PNG).
const categoryImages = [
  "/products/rakor-orig.png",
  "/products/exproof-orig.png",
  "/products/emt-orig.png",
  "/products/spiral-orig.png",
  "/products/gemi-orig.png",
  "/products/kanal-orig.png",
  "/products/fan-orig.png",
] as const;

const coverflowText = {
  tr: {
    eyebrow: "Ürün Gruplarımız",
    headlineLead: "Çözümümüzde Güç,",
    headlineAccent: "Detayda Güven",
    description: "Endüstriyel elektrik altyapılarınız için geniş ürün gruplarımızla yanınızdayız.",
    featured: "Öne Çıkan",
    review: "İncele",
    prev: "Önceki kategori",
    next: "Sonraki kategori",
    code: "ÜRÜN",
    trust: ["Yüksek Kalite", "Hızlı Teslimat", "Teknik Destek", "Geniş Ürün Yelpazesi"],
    descs: [
      "Kabloları güvenli ve sızdırmaz bağlayan dayanıklı rakorlar.",
      "Tehlikeli alanlar için ATEX belgeli patlama korumalı ürünler.",
      "Elektrik hatları için dayanıklı çelik boru ve aksesuarları.",
      "Kabloları koruyan esnek ve dayanıklı spiral borular.",
      "Denizcilik için korozyona dayanıklı elektrik bağlantı ürünleri.",
      "Makinelerde kablo hareketini düzenleyen taşıyıcı kanallar.",
      "Patlayıcı ortamlar için güvenli exproof havalandırma fanları.",
    ],
  },
  en: {
    eyebrow: "Our Product Groups",
    headlineLead: "Strength in Our Solution,",
    headlineAccent: "Trust in the Detail",
    description: "We support your industrial electrical infrastructures with our wide range of product groups.",
    featured: "Featured",
    review: "Explore",
    prev: "Previous category",
    next: "Next category",
    code: "ITEM",
    trust: ["High Quality", "Fast Delivery", "Technical Support", "Wide Product Range"],
    descs: [
      "Durable glands that connect cables safely and watertight.",
      "ATEX-certified explosion-protected products for hazardous areas.",
      "Durable steel conduit and accessories for electrical lines.",
      "Flexible and durable conduits that protect cables.",
      "Corrosion-resistant electrical connection products for marine use.",
      "Carrier chains that organize cable movement on machinery.",
      "Safe ex-proof ventilation fans for explosive atmospheres.",
    ],
  },
} as const;

const N = categoryImages.length;
const AUTO_MS = 4000;

const particles = [
  { left: "12%", top: "30%", d: "0s", dur: "8s", s: 4 },
  { left: "28%", top: "62%", d: "1.4s", dur: "9.5s", s: 3 },
  { left: "47%", top: "22%", d: "3s", dur: "8.5s", s: 5 },
  { left: "66%", top: "58%", d: "0.7s", dur: "10s", s: 3 },
  { left: "82%", top: "34%", d: "2.3s", dur: "9s", s: 4 },
  { left: "90%", top: "68%", d: "4.1s", dur: "8s", s: 3 },
] as const;

/* ------------------------------------------------------------------ */
/* Bölüm                                                               */
/* ------------------------------------------------------------------ */

export function ProductCoverflowSection({ locale = "tr" }: { locale?: Locale }) {
  const t = coverflowText[locale];
  const categories = getCategories(locale).map((c, i) => ({
    title: c.title,
    desc: t.descs[i]!,
    href: c.ready ? localizeHref(`/urunler/${c.slug}`, locale) : c.externalHref,
    img: categoryImages[i]!,
  }));

  const [active, setActive] = useState(0);
  const [trackH, setTrackH] = useState(440);

  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dims = useRef({ cw: 300, ch: 400, sp: 240 });

  const activeRef = useRef(0);
  const pausedRef = useRef(false);
  const hoverRef = useRef(false);
  const movedRef = useRef(false);
  const startXRef = useRef(0);
  const downRef = useRef(false);
  const capturedRef = useRef(false);
  const dragFracRef = useRef(0);
  const wheelLockRef = useRef(false);
  const reducedRef = useRef(false);

  /** Kartları sürekli (kesirli) bir konuma göre 3D yerleştir — canlı sürükleme için. */
  const renderAt = useCallback((pos: number, animated: boolean) => {
    const { cw, ch, sp } = dims.current;
    const dur = animated && !reducedRef.current ? 0.7 : 0;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      let off = i - pos;
      off = ((off % N) + N) % N;
      if (off > N / 2) off -= N;
      const a = Math.abs(off);

      const x = off * sp;
      const z = -Math.min(a, 3) * 160;
      const rotY = -Math.max(-2.2, Math.min(2.2, off)) * 27;
      const scale = Math.max(0.5, 1 - Math.min(a, 3) * 0.16);
      const opacity = a > 2.6 ? 0 : Math.max(0, 1 - a * 0.34);
      const blur = Math.min(a, 3) * 1.1;

      card.style.width = `${cw}px`;
      card.style.height = `${ch}px`;
      card.style.zIndex = String(60 - Math.round(a * 10));
      card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";

      const vars = {
        xPercent: -50,
        yPercent: -50,
        x,
        z,
        rotationY: rotY,
        scale,
        autoAlpha: opacity,
      };
      if (dur === 0) gsap.set(card, vars);
      else gsap.to(card, { ...vars, duration: dur, ease: "power3.out", overwrite: "auto" });
    });
  }, []);

  const place = useCallback(
    (animated: boolean) => renderAt(activeRef.current, animated),
    [renderAt],
  );

  const measure = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const w = el.clientWidth;
    const cw = Math.round(Math.max(240, Math.min(360, w * 0.44)));
    const ch = Math.round(cw * 1.32);
    const sp = Math.round(cw * 0.82);
    dims.current = { cw, ch, sp };
    setTrackH(ch);
    place(false);
  }, [place]);

  const go = useCallback((dir: number) => {
    setActive((a) => (a + dir + N) % N);
  }, []);

  // ölçüm + resize
  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = requestAnimationFrame(measure);
    const el = viewportRef.current;
    const ro = el ? new ResizeObserver(measure) : null;
    if (el && ro) ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [measure]);

  // aktif değişince yeniden yerleştir
  useEffect(() => {
    activeRef.current = active;
    place(true);
  }, [active, place]);

  // otomatik döngü
  useEffect(() => {
    if (reducedRef.current) return;
    const id = setInterval(() => {
      if (!pausedRef.current) setActive((a) => (a + 1) % N);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, []);

  // canlı sürükleme — kartlar parmağı/fareyi 3D takip eder, bırakınca en yakına oturur.
  // Pointer yakalama yalnızca gerçek sürükleme başlayınca yapılır; böylece tek tık = kart seçme bozulmaz.
  const onPointerDown = (e: React.PointerEvent) => {
    downRef.current = true;
    movedRef.current = false;
    capturedRef.current = false;
    startXRef.current = e.clientX;
    dragFracRef.current = 0;
    pausedRef.current = true;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!downRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 5) {
      movedRef.current = true;
      if (!capturedRef.current) {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        capturedRef.current = true;
      }
    }
    if (!movedRef.current) return;
    // sağa sürükle → önceki; sola → sonraki
    dragFracRef.current = -dx / dims.current.sp;
    renderAt(activeRef.current + dragFracRef.current, false);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!downRef.current) return;
    downRef.current = false;
    pausedRef.current = hoverRef.current;
    if (capturedRef.current) {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      capturedRef.current = false;
    }
    if (movedRef.current) {
      const raw = activeRef.current + dragFracRef.current;
      const target = ((Math.round(raw) % N) + N) % N;
      if (target === activeRef.current) renderAt(target, true);
      else setActive(target);
    }
    dragFracRef.current = 0;
  };
  // tekerlek / trackpad — yatay baskın kaydırmada kategori değiştir
  const onWheel = (e: React.WheelEvent) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (Math.abs(d) < 12 || wheelLockRef.current) return;
    wheelLockRef.current = true;
    go(d > 0 ? 1 : -1);
    window.setTimeout(() => {
      wheelLockRef.current = false;
    }, 320);
  };

  return (
    <section
      className="relative overflow-hidden bg-[#070c14] py-20 sm:py-24 lg:py-28"
      aria-labelledby="coverflow-heading"
    >
      {/* ---- arka plan dekoru ---- */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* derin gradyan */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(1,172,211,0.14),transparent_60%),linear-gradient(180deg,#070c14_0%,#0a121c_55%,#070c14_100%)]" />
        {/* blueprint grid */}
        <div
          className="adx-anim-grid absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(123,214,236,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(123,214,236,0.5) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
            maskImage: "radial-gradient(ellipse 70% 65% at 50% 45%, #000 30%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 65% at 50% 45%, #000 30%, transparent 80%)",
          }}
        />
        {/* ince teknik çizgiler */}
        <div className="absolute inset-x-0 top-[18%] h-px bg-gradient-to-r from-transparent via-[#01ACD3]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-[16%] h-px bg-gradient-to-r from-transparent via-[#FFC600]/20 to-transparent" />
        {/* parçacıklar */}
        {particles.map((p, i) => (
          <span
            key={i}
            className="adx-anim-particle absolute rounded-full bg-[#7fd6ec]"
            style={{
              left: p.left,
              top: p.top,
              width: p.s,
              height: p.s,
              animationDelay: p.d,
              animationDuration: p.dur,
              boxShadow: "0 0 8px 2px rgba(1,172,211,0.55)",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---- başlık ---- */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#FFC600]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8BC3D6]">
              {t.eyebrow}
            </span>
            <span className="h-px w-8 bg-[#FFC600]" />
          </div>
          <h2
            id="coverflow-heading"
            className="mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white"
          >
            <span className="text-white">{t.headlineLead}</span>{" "}
            <span className="text-[#FFC600]">
              {t.headlineAccent}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
            {t.description}
          </p>
        </div>

        {/* ---- coverflow ---- */}
        <div
          className="relative mt-14 select-none"
          onMouseEnter={() => {
            hoverRef.current = true;
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            hoverRef.current = false;
            pausedRef.current = false;
          }}
        >
          {/* oklar */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.prev}
            className="absolute left-0 top-1/2 z-40 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition hover:border-[#FFC600]/60 hover:bg-white/10 active:scale-95 sm:flex lg:h-14 lg:w-14"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.next}
            className="absolute right-0 top-1/2 z-40 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition hover:border-[#FFC600]/60 hover:bg-white/10 active:scale-95 sm:flex lg:h-14 lg:w-14"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* sahne */}
          <div
            ref={viewportRef}
            className="relative mx-auto w-full max-w-5xl cursor-grab touch-pan-y active:cursor-grabbing"
            style={{
              height: trackH,
              perspective: "1700px",
              transformStyle: "preserve-3d",
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            onWheel={onWheel}
          >
            {categories.map((c, i) => {
              const isActive = i === active;
              return (
                <div
                  key={c.title}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  onClick={(e) => {
                    if (movedRef.current) {
                      e.preventDefault();
                      return;
                    }
                    if (!isActive) {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                  className={`absolute left-1/2 top-1/2 flex flex-col overflow-hidden rounded-[26px] border bg-[#0c1422] [transform-style:preserve-3d] ${
                    isActive
                      ? "cursor-default border-[#FFC600]/70 shadow-[0_0_0_1px_rgba(255,198,0,0.5),0_40px_90px_-30px_rgba(255,198,0,0.35),0_30px_70px_-30px_rgba(0,0,0,0.8)]"
                      : "cursor-pointer border-white/10 shadow-[0_30px_70px_-34px_rgba(0,0,0,0.9)]"
                  }`}
                >
                  {/* görsel — orijinal tam PNG, beyaz zemin */}
                  <div className="relative h-[56%] w-full overflow-hidden bg-white">
                    <Image
                      src={c.img}
                      alt={c.title}
                      fill
                      sizes="360px"
                      loading="eager"
                      className="object-contain p-6"
                      draggable={false}
                    />
                    {/* rozetler */}
                    <div className="absolute left-3 top-3 flex flex-col gap-2">
                      {isActive && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC600] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#1f2c39] shadow">
                          {t.featured}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* içerik */}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8BC3D6]/70">
                      {`${t.code}-${String(i + 1).padStart(2, "0")}`}
                    </span>
                    <span className="mt-1.5 block font-[family-name:var(--font-montserrat)] text-[17px] font-bold leading-snug text-white">
                      {c.title}
                    </span>
                    <p className="mt-2 text-[13px] leading-snug text-white/60">
                      {c.desc}
                    </p>
                    <a
                      href={c.href}
                      onClick={(e) => e.stopPropagation()}
                      tabIndex={isActive ? 0 : -1}
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-[#FFC600] transition hover:gap-2.5"
                    >
                      {t.review}
                      <ArrowIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---- ilerleme navigasyonu ---- */}
        <div className="mt-12 flex items-center justify-center gap-2.5">
          {categories.map((c, i) => (
            <button
              key={c.title}
              type="button"
              onClick={() => setActive(i)}
              aria-label={c.title}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === active ? "w-9 bg-[#FFC600]" : "w-3 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <p className="mt-4 text-center text-[13px] font-medium text-white/50">
          <span className="text-white/80">{categories[active].title}</span>
          {` · ${active + 1} / ${N}`}
        </p>

        {/* ---- trust bar ---- */}
        <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-md">
          <ul className="grid grid-cols-2 gap-y-3 sm:grid-cols-4">
            {t.trust.map((label) => (
              <li key={label} className="flex items-center justify-center gap-2.5 text-[13px] font-semibold text-white/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#01ACD3]/15 text-[#7fd6ec] ring-1 ring-inset ring-[#01ACD3]/30">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
