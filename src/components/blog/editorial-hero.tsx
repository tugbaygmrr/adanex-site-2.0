import Image from "next/image";
import {
  caveat,
  playfair,
  NAVY,
  YELLOW,
  Tape,
  Polaroid,
  HandNote,
  CertSticker,
  Sparkle,
} from "@/components/blog/editorial-kit";
import type { Locale } from "@/i18n/config";

const heroText = {
  tr: {
    badge: "Vaka İncelemesi",
    tag: "Tehlikeli Alan Altyapısı",
    titleA: "Petrokimya",
    titleB: "Tesisinde",
    titleEm: "ATEX",
    titleC: "Uyumlu Altyapı",
    desc: "Bir rafineri genişleme projesinde Zone 1 ve Zone 2 sahaların exproof elektrik altyapısını baştan sona kurguladık. İşte sahadan notlar, ürünler ve mühendislik kararları.",
    author: "Adanex Mühendislik",
    date: "Haziran 2026",
    read: "9 dk okuma",
    photo1Alt: "Endüstriyel elektrik pano sistemi",
    photo1Caption: "kontrol & dağıtım",
    photo2Alt: "Saha mühendisleri",
    photo2Caption: "saha ekibi · 2025",
    note: "sahadan kareler ↗",
  },
  en: {
    badge: "Case Study",
    tag: "Hazardous-Area Infrastructure",
    titleA: "ATEX-Compliant",
    titleB: "Infrastructure at a",
    titleEm: "Petrochemical",
    titleC: "Facility",
    desc: "On a refinery expansion project, we engineered the ex-proof electrical infrastructure of the Zone 1 and Zone 2 areas end to end. Here are the field notes, products and engineering decisions.",
    author: "Adanex Engineering",
    date: "June 2026",
    read: "9 min read",
    photo1Alt: "Industrial electrical panel system",
    photo1Caption: "control & distribution",
    photo2Alt: "Field engineers",
    photo2Caption: "field team · 2025",
    note: "field snapshots ↗",
  },
} as const;

/**
 * SECTION 1 — Editöryel blog kapağı (hero).
 * Dergi kapağı estetiği: tam kanama rafineri görseli + serif manşet + scrapbook aksanları.
 */
export function EditorialHero({ locale = "tr" }: { locale?: Locale }) {
  const t = heroText[locale];
  return (
    <header className={`relative overflow-hidden bg-[#071D49] ${caveat.variable} ${playfair.variable}`}>
      {/* arka plan görseli + scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src="/about-refinery.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,#071D49_0%,rgba(7,29,73,0.92)_42%,rgba(7,29,73,0.7)_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,197,24,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 70% 80% at 30% 40%, #000 20%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 30% 40%, #000 20%, transparent 80%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-20 pt-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-28">
        {/* ---- sol — manşet ---- */}
        <div>
          <span className="inline-flex items-center gap-2.5">
            <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
            <span className="rounded-full bg-[#F5C518] px-3 py-1 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.22em] text-[#071D49]">
              {t.badge}
            </span>
            <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
              {t.tag}
            </span>
          </span>

          <h1
            className={`${playfair.className} mt-7 text-[clamp(2.6rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.01em] text-white`}
          >
            {t.titleA}
            <br />
            {t.titleB}{" "}
            <span className="relative inline-block italic text-[#F5C518]">
              {t.titleEm}
              <Sparkle className="absolute -right-7 -top-3 h-6 w-6 hidden sm:block" />
            </span>
            <br />
            {t.titleC}
          </h1>

          <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-white/75">
            {t.desc}
          </p>

          {/* byline */}
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-[family-name:var(--font-montserrat)] text-[12px] font-semibold uppercase tracking-[0.18em] text-white/55">
            <span className="text-white/80">{t.author}</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{t.date}</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{t.read}</span>
          </div>
        </div>

        {/* ---- sağ — polaroid + sticker kompozisyon ---- */}
        <div className="relative mx-auto h-[360px] w-full max-w-sm sm:h-[420px]">
          <Polaroid
            src="/about-step-4.png"
            alt={t.photo1Alt}
            caption={t.photo1Caption}
            className="absolute right-2 top-2 w-56 sm:w-64"
            sizes="280px"
            rotate={6}
            sway
          />
          <Polaroid
            src="/mission-photo-1.png"
            alt={t.photo2Alt}
            caption={t.photo2Caption}
            className="absolute bottom-2 left-0 z-10 w-48 sm:w-56"
            sizes="240px"
            rotate={-7}
            ratio="aspect-[5/4]"
          />
          <CertSticker
            label="ATEX"
            sub="2014/34/EU"
            tone="yellow"
            size={96}
            rotate={-12}
            className="absolute -left-2 top-4 z-20"
          />
          <Tape rotate={-10} tone="paper" className="right-16 top-0 !w-24" />
          <HandNote
            rotate={6}
            className="absolute -bottom-4 right-4 z-20 text-[22px] leading-tight text-[#F5C518]"
          >
            {t.note}
          </HandNote>
        </div>
      </div>

      {/* alt kenar — yırtık kağıt geçişi */}
      <div className="relative z-10 h-6 w-full" style={{ background: NAVY }} aria-hidden>
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="absolute bottom-0 h-6 w-full" fill="#FBFAF6">
          <path d="M0 24 L0 10 Q 60 2 120 10 T 240 10 T 360 8 T 480 12 T 600 8 T 720 12 T 840 8 T 960 12 T 1080 8 T 1200 10 L1200 24 Z" />
        </svg>
      </div>
    </header>
  );
}
