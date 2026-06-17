"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Step = {
  num: string;
  image: string;
  eyebrow: string;
  title: string;
  body: string;
};

const STEPS: readonly Step[] = [
  {
    num: "01",
    image: "/about-step-1.png",
    eyebrow: "Kurumsal",
    title: "Endüstriyel elektrikte güvenilir çözüm ortağınız",
    body: "Adanex Elektrik; Kocaeli merkezli olarak tehlikeli alanlarda ve ağır endüstride çalışan müşterilerimize ATEX uyumlu, sertifikalı ve dayanıklı elektrik ekipmanları sunar. Enerjinin güvenle taşınması, dağıtılması ve kullanılması için doğru ürünü doğru zamanda teslim ederiz.",
  },
  {
    num: "02",
    image: "/about-step-2.png",
    eyebrow: "Kalite Kontrol",
    title: "Sahada doğrulanmış, sertifikalı ürün gamı",
    body: "Tehlikeli alan sınıflarına yönelik exproof ürünler, EMT boruları, kablo rakorları, spiral borular ve gemi malzemeleri başta olmak üzere geniş bir portföyle çalışırız. Her ürün; uluslararası standartlar ve müşteri şartnamesine uygun olarak titizlikle seçilir, gerektiğinde sahada test edilir.",
  },
  {
    num: "03",
    image: "/about-step-3.png",
    eyebrow: "Lojistik",
    title: "Stoktan hızlı, projeye zamanında",
    body: "Türkiye genelinde proje akışına göre planlanmış sevkiyat. Stoklu çalıştığımız ürünlerde aynı gün, özel temin gerektirenlerde ise net termin bilgisiyle yola çıkarız. Kocaeli sanayi bölgesindeki konumumuz; ülkenin dört bir yanına ulaşımı kısaltır.",
  },
  {
    num: "04",
    image: "/about-step-4.png",
    eyebrow: "Mühendislik",
    title: "Adanex panoları — sahada tasarlanmış güç",
    body: "Düşük gerilim, otomasyon ve dağıtım panolarımızı; sektör koşullarına uygun şekilde tasarlar, sertifikalı bileşenlerle üretiriz. Korumalı kabinler, ATEX uyumlu çözümler ve uzun ömür için tasarlanmış mimari ile devreye alma süreci kısalır.",
  },
  {
    num: "05",
    image: "/about-step-5.png",
    eyebrow: "Ürün Detayı",
    title: "Bileşen seviyesinde kalite",
    body: "ADM6-125 serisi gibi ana hat şalt ekipmanlarımızda — IEC 60947-2 uyumlu, 10 kA kısa devre kapasiteli, 400/415 V çalışma aralığı. Her bir bileşen; uzun ömür, güvenli anahtarlama ve kolay servis için seçilmiştir.",
  },
];

/** Her adımın scroll mesafesi (vh). */
const SLOT_VH = 80;

export function AboutProcessSection() {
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

  const N = STEPS.length;
  const activeIdx = Math.min(N - 1, Math.floor(progress * N * 0.999));
  const active = STEPS[activeIdx]!;

  return (
    <section
      ref={sectionRef}
      className="relative bg-black"
      aria-labelledby="about-process-heading"
      style={{ height: `calc(100vh + ${(N - 1) * SLOT_VH}vh)` }}
    >
      <h2 id="about-process-heading" className="sr-only">
        Hakkımızda
      </h2>

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 5 görsel stacklenmiş — sadece aktif olan görünür (display:block / none).
            Geçiş YOK, anında değişiyor. */}
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className={`absolute inset-0 ${i === activeIdx ? "block" : "hidden"}`}
            aria-hidden={i !== activeIdx}
          >
            <Image
              src={step.image}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))}

        {/* Yazı okunabilirliği için yumuşak sol-alt degrade (karartmasız fotoğraf) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full max-w-[min(100%,820px)] bg-gradient-to-r from-black/72 via-black/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {/* Sarı üst aksent çizgi */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#FFC600] to-transparent" />

        {/* Üst bar: breadcrumb + ilerleme sayacı */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-4 pt-[calc(env(safe-area-inset-top)+4.75rem)] sm:px-6 sm:pt-[calc(env(safe-area-inset-top)+5.25rem)] lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <nav
              aria-label="breadcrumb"
              className="pointer-events-auto flex items-center gap-2 text-xs text-white/85"
            >
              <Link href="/" className="transition hover:text-[#FFC600]">
                Anasayfa
              </Link>
              <span aria-hidden className="text-white/40">/</span>
              <span className="font-medium text-white">Hakkımızda</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC600]/40 bg-[#FFC600]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFC600] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFC600]" />
              {String(activeIdx + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Sağ orta: dikey numara göstergesi */}
        <div className="absolute right-4 top-1/2 z-10 -translate-y-1/2 sm:right-8 lg:right-12">
          <ol className="flex flex-col items-center gap-3.5">
            {STEPS.map((step, i) => {
              const isActive = i === activeIdx;
              return (
                <li key={step.num}>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold ${
                      isActive
                        ? "border-[#FFC600] bg-[#FFC600] text-[#0f172a] shadow-[0_0_0_5px_rgba(255,198,0,0.25)]"
                        : "border-white/40 bg-black/30 text-white/85 backdrop-blur-sm"
                    }`}
                  >
                    {step.num}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Sol alt: eyebrow + başlık + uzun açıklama */}
        <div className="absolute inset-x-0 bottom-0 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#FFC600] [text-shadow:0_1px_4px_rgba(0,0,0,0.7)]">
                <span className="h-[2px] w-8 bg-[#FFC600]" />
                {active.eyebrow}
              </p>
              <h3 className="mt-4 font-[family-name:var(--font-montserrat)] text-[clamp(1.85rem,4.2vw,3.2rem)] font-bold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
                {active.title}
              </h3>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/95 sm:text-base [text-shadow:0_1px_5px_rgba(0,0,0,0.7)]">
                {active.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
