import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#F5C518";
const NAVY = "#071D49";

const heroText = {
  tr: {
    home: "Anasayfa",
    products: "Ürünler",
    family: "Ürün Ailesi",
    productCount: (n: number) => `${n}+ Ürün`,
    explore: "Ürünleri İncele",
    catalog: "Kataloğu İndir",
  },
  en: {
    home: "Home",
    products: "Products",
    family: "Product Family",
    productCount: (n: number) => `${n}+ Products`,
    explore: "Explore Products",
    catalog: "Download Catalog",
  },
} as const;

/** Soluk endüstriyel arka plan — teknik grid + Ex altıgen filigranı + blueprint çizimleri. */
function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* teknik grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#071D49 1px, transparent 1px), linear-gradient(90deg, #071D49 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* büyük Ex altıgen filigranı */}
      <svg className="absolute -right-16 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 text-[#071D49]/[0.045] lg:block" viewBox="0 0 200 200" fill="none">
        <path d="M100 4 170 44v112l-70 40-70-40V44z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M100 30 146 56v88l-46 26-46-26V56z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="1.2" />
        <text x="100" y="118" textAnchor="middle" fontSize="52" fontWeight="800" fill="currentColor" fontFamily="Montserrat, sans-serif">Ex</text>
      </svg>
      {/* blueprint teknik çizim sol alt */}
      <svg className="absolute -left-10 bottom-[-40px] hidden h-72 w-72 text-[#01ACD3]/[0.05] md:block" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="54" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1" />
        <path d="M100 6v188M6 100h188M30 30l140 140M170 30 30 170" stroke="currentColor" strokeWidth="0.8" />
      </svg>
      {/* sıcak sarı glow */}
      <div
        className="absolute right-[18%] top-[18%] h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${YELLOW}, transparent 70%)` }}
      />
    </div>
  );
}

/** Yüzen parçacıklar (dekoratif). */
function Particles() {
  const dots = [
    { top: "16%", left: "8%", s: 6, c: YELLOW, a: "adx-anim-float" },
    { top: "70%", left: "14%", s: 4, c: NAVY, a: "adx-anim-float-slow" },
    { top: "30%", left: "54%", s: 5, c: "#01ACD3", a: "adx-anim-float-slow" },
    { top: "82%", left: "62%", s: 7, c: YELLOW, a: "adx-anim-float" },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className={`absolute rounded-full opacity-40 ${d.a}`}
          style={{ top: d.top, left: d.left, width: d.s, height: d.s, backgroundColor: d.c }}
        />
      ))}
    </div>
  );
}

const CYAN = "#01ACD3";

/** Hero ürün görseli çevresinde mühendislik / elektrik HUD efekt katmanı. */
function HeroTechFx() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {/* dönen reticle halkaları */}
      <div className="absolute left-1/2 top-[46%] h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 400 400" className="adx-anim-spin-slow absolute inset-0 h-full w-full" style={{ transformOrigin: "center", color: NAVY }} fill="none">
          <circle cx="200" cy="200" r="194" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="2 12" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1="200" y1="8" x2="200" y2="20" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" transform={`rotate(${i * 15} 200 200)`} />
          ))}
        </svg>
        <svg viewBox="0 0 400 400" className="adx-anim-spin-rev absolute inset-0 h-full w-full" style={{ transformOrigin: "center", color: CYAN }} fill="none">
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="46 18" />
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeOpacity="0.08" strokeWidth="6" strokeDasharray="1 40" strokeLinecap="round" />
        </svg>
      </div>

      {/* merkezden yayılan pulse halkaları */}
      {[0, 1.6].map((d) => (
        <span
          key={d}
          className="adx-anim-pulse-ring absolute left-1/2 top-[46%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ border: `1px solid ${CYAN}`, animationDelay: `${d}s` }}
        />
      ))}

      {/* akan devre hatları + düğümler */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 320" fill="none" preserveAspectRatio="none">
        <path className="adx-anim-dash" d="M2 60 H70 L92 82 H150" stroke={CYAN} strokeOpacity="0.5" strokeWidth="1.4" />
        <path className="adx-anim-dash" d="M398 250 H320 L300 230 H236" stroke={YELLOW} strokeOpacity="0.6" strokeWidth="1.4" style={{ animationDelay: "1s" }} />
        <path className="adx-anim-dash" d="M6 280 H80 L104 256" stroke={NAVY} strokeOpacity="0.25" strokeWidth="1.4" style={{ animationDelay: "0.5s" }} />
        {[
          [70, 60], [92, 82], [320, 250], [300, 230], [80, 280],
        ].map(([cx, cy], i) => (
          <circle key={i} className="adx-anim-blink" cx={cx} cy={cy} r="2.6" fill={i % 2 ? YELLOW : CYAN} style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
      </svg>

      {/* elektrik sinyali (sine) */}
      <svg className="adx-anim-blink absolute bottom-[12%] left-[6%] h-10 w-40" viewBox="0 0 160 40" fill="none" preserveAspectRatio="none">
        <path d="M0 20 Q 10 0 20 20 T 40 20 T 60 20 T 80 20 T 100 20 T 120 20 T 140 20 T 160 20" stroke={CYAN} strokeOpacity="0.55" strokeWidth="1.4" />
      </svg>

      {/* köşe HUD braketleri */}
      {[
        "left-1 top-1 border-l-2 border-t-2",
        "right-1 top-1 border-r-2 border-t-2",
        "left-1 bottom-1 border-l-2 border-b-2",
        "right-1 bottom-1 border-r-2 border-b-2",
      ].map((c) => (
        <span key={c} className={`absolute h-6 w-6 ${c}`} style={{ borderColor: `${YELLOW}99` }} />
      ))}

      {/* yükselen parçacıklar */}
      {[
        { l: "16%", b: "20%", c: CYAN, d: 0 },
        { l: "72%", b: "16%", c: YELLOW, d: 1.4 },
        { l: "50%", b: "8%", c: CYAN, d: 2.6 },
      ].map((p, i) => (
        <span
          key={i}
          className="adx-anim-particle absolute h-1.5 w-1.5 rounded-full"
          style={{ left: p.l, bottom: p.b, backgroundColor: p.c, animationDelay: `${p.d}s` }}
        />
      ))}
    </div>
  );
}

export function CategoryHero({
  title,
  description,
  intro,
  image,
  heroImage,
  count,
  badges,
  locale = "tr",
}: {
  title: string;
  description: string;
  intro?: string;
  image: string;
  /** Hazır hero görseli (kendi platform/ışık kompozisyonu olan). */
  heroImage?: string;
  count: number;
  /** Yüzen cam rozetler (örn. ["ATEX", "IP68", "Pirinç"]). */
  badges?: string[];
  locale?: Locale;
}) {
  const t = heroText[locale];
  const floatBadges = badges?.slice(0, 3) ?? [];
  return (
    <section className="relative overflow-hidden bg-white pt-[calc(4.25rem+2.5rem)] pb-14 sm:pb-16 lg:pt-[calc(4.25rem+4rem)] lg:pb-24">
      <HeroBackground />
      <Particles />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* breadcrumb */}
        <nav className="flex items-center gap-2 text-[12.5px] text-[#778C9A]" aria-label="breadcrumb">
          <Link href={localizeHref("/", locale)} className="transition hover:text-[#071D49]">{t.home}</Link>
          <span aria-hidden>›</span>
          <span>{t.products}</span>
          <span aria-hidden>›</span>
          <span className="font-semibold text-[#071D49]">{title}</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* sol — metin */}
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#071D49]/10 bg-[#071D49]/[0.03] px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#071D49]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: YELLOW }} />
              {t.family}
              <span className="text-[#778C9A]">•</span>
              <span style={{ color: "#9a7b00" }}>{t.productCount(count)}</span>
            </span>

            <h1
              className="mt-6 font-[family-name:var(--font-montserrat)] text-[clamp(2.3rem,5vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.035em]"
              style={{ color: YELLOW }}
            >
              {title}
            </h1>

            <p className="mt-5 max-w-xl text-[16px] font-medium leading-relaxed text-[#334155] sm:text-[17px]">
              {description}
            </p>
            {intro ? (
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-[#64748B]">{intro}</p>
            ) : null}

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#urunler"
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold text-[#071D49] shadow-[0_16px_36px_-14px_rgba(245,197,24,0.7)] ring-1 ring-black/5 transition hover:brightness-[1.04] active:scale-[0.98]"
                style={{ backgroundColor: YELLOW }}
              >
                {t.explore}
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
              <a
                href={site.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center justify-center rounded-full border border-slate-300 bg-white px-7 text-[15px] font-semibold text-[#071D49] transition hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98]"
              >
                {t.catalog}
              </a>
            </div>
          </div>

          {/* sağ — hazır hero görseli veya yüzen kompozisyon */}
          {heroImage ? (
            <div className="relative mx-auto w-full max-w-xl">
              <div
                className="absolute inset-x-[8%] top-[10%] bottom-[18%] rounded-full opacity-55 blur-2xl"
                style={{ background: `radial-gradient(closest-side, ${YELLOW}33, transparent 72%)` }}
                aria-hidden
              />
              <HeroTechFx />
              <div className="adx-anim-float relative z-10">
                <Image
                  src={heroImage}
                  alt={title}
                  width={1536}
                  height={840}
                  priority
                  sizes="(min-width:1024px) 46vw, 92vw"
                  className="h-auto w-full object-contain [filter:drop-shadow(0_36px_46px_rgba(7,29,73,0.22))]"
                />
              </div>
              {/* HUD teknik veri etiketleri */}
              {floatBadges.map((b, i) => {
                const pos = ["left-[1%] top-[4%]", "right-[1%] top-[20%]", "left-[6%] top-[40%]"][i];
                const anim = i % 2 ? "adx-anim-float-slow" : "adx-anim-float";
                return (
                  <span
                    key={b}
                    className={`absolute z-20 ${pos} ${anim} inline-flex max-w-[240px] items-center gap-1.5 rounded-lg border border-[#071D49]/12 bg-white/80 px-2.5 py-1.5 font-mono text-[10.5px] font-bold uppercase leading-tight tracking-wide text-[#071D49] shadow-[0_18px_40px_-22px_rgba(7,29,73,0.5)] backdrop-blur`}
                  >
                    <span className="adx-anim-blink h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: CYAN }} />
                    <span>{b}</span>
                  </span>
                );
              })}
            </div>
          ) : (
          <div className="relative mx-auto aspect-square w-full max-w-lg">
            {/* Ex altıgen çerçeve */}
            <svg className="absolute inset-0 h-full w-full text-[#F5C518]/40" viewBox="0 0 200 200" fill="none" aria-hidden>
              <path d="M100 10 164 46v108l-64 36-64-36V46z" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            {/* radyal zemin */}
            <div
              className="absolute inset-[8%] rounded-full opacity-60"
              style={{ background: `radial-gradient(closest-side, ${YELLOW}28, transparent 70%)` }}
              aria-hidden
            />
            {/* premium platform gölgesi */}
            <div className="absolute bottom-[14%] left-1/2 h-6 w-[58%] -translate-x-1/2 rounded-[50%] bg-[#071D49]/15 blur-xl" aria-hidden />

            {/* ana ürün — yüzen */}
            <div className="adx-anim-float absolute inset-0">
              <Image
                src={image}
                alt={title}
                fill
                priority
                sizes="(min-width:1024px) 44vw, 90vw"
                className="object-contain p-8 [filter:drop-shadow(0_36px_50px_rgba(7,29,73,0.28))]"
              />
            </div>

            {/* yüzen cam rozetler */}
            {floatBadges.map((b, i) => {
              const pos = [
                "left-0 top-[18%]",
                "right-0 top-[42%]",
                "left-[10%] bottom-[16%]",
              ][i];
              const anim = i % 2 ? "adx-anim-float-slow" : "adx-anim-float";
              return (
                <span
                  key={b}
                  className={`absolute ${pos} ${anim} inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-1.5 text-[12px] font-bold text-[#071D49] shadow-[0_18px_40px_-20px_rgba(7,29,73,0.45)] backdrop-blur`}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: YELLOW }} />
                  {b}
                </span>
              );
            })}

            {/* Ex rozet */}
            <span
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl font-[family-name:var(--font-montserrat)] text-[16px] font-extrabold text-white shadow-lg"
              style={{ backgroundColor: NAVY }}
            >
              Ex
            </span>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
