import Image from "next/image";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#FFC600";

const ctaText = {
  tr: {
    headlinePre: "Güvenli elektrik altyapıları için ",
    headlineAccent: "doğru çözüm ortağını",
    headlinePost: " seçin.",
    description:
      "Exproof ürünlerden EMT sistemlerine, kablo rakorlarından endüstriyel bağlantı ekipmanlarına kadar geniş ürün portföyümüzle projelerinize güven ve performans katıyoruz.",
    getQuote: "Teklif Al",
    viewProducts: "Ürünleri İncele",
    trust: [
      "ATEX & IECEx Uyumlu Ürünler",
      "Hızlı Teslimat",
      "Teknik Destek",
      "Geniş Ürün Yelpazesi",
    ],
    ratingTitle: "Google İşletme Yorumları",
    ratingSub: "Gerçek müşteri değerlendirmeleri",
    atexTitle: "ATEX Sertifikalı",
    productRange: "Ürün gamı",
    brandSub: "Endüstriyel Elektrik Çözümleri",
    imageAlt: "Adanex endüstriyel elektrik pano ve dağıtım sistemleri",
    stats: [
      { v: "7", l: "Ürün Grubu" },
      { v: "10+", l: "Model" },
      { v: "ATEX", l: "Uyumlu" },
    ],
  },
  en: {
    headlinePre: "Choose the ",
    headlineAccent: "right solution partner",
    headlinePost: " for safe electrical infrastructures.",
    description:
      "From ex-proof products to EMT systems, from cable glands to industrial connection equipment, we bring trust and performance to your projects with our broad product portfolio.",
    getQuote: "Get a Quote",
    viewProducts: "View Products",
    trust: [
      "ATEX & IECEx Compliant Products",
      "Fast Delivery",
      "Technical Support",
      "Wide Product Range",
    ],
    ratingTitle: "Google Business Reviews",
    ratingSub: "Genuine customer reviews",
    atexTitle: "ATEX Certified",
    productRange: "Product range",
    brandSub: "Industrial Electrical Solutions",
    imageAlt: "Adanex industrial electrical panels and distribution systems",
    stats: [
      { v: "7", l: "Product Groups" },
      { v: "10+", l: "Models" },
      { v: "ATEX", l: "Compliant" },
    ],
  },
} as const;

type IconProps = { className?: string };

function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 12.5 4.2 4.2L19 7" />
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
function ShieldCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.4 7.5 9 4.3-1.6 7.5-4.4 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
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
function BoltIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13 2 4.5 13.2h5.3L9 22l8.5-11.2h-5.3L13 2Z" />
    </svg>
  );
}

const miniProducts = [
  "/products/exproof.png",
  "/products/rakor.png",
  "/products/emt.png",
  "/products/junction.png",
] as const;

/** Arka plan dekoru — %3 grid, ATEX altıgen, kavisli çizgiler, noktalar. */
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
      <svg className="absolute -left-10 top-10 h-72 w-72 text-[#0F172A]/[0.035]" viewBox="0 0 200 200" fill="none">
        <path d="M100 8 170 50v100l-70 42-70-42V50z" stroke="currentColor" strokeWidth="2" />
        <path d="M100 40 142 64v72l-42 24-42-24V64z" stroke="currentColor" strokeWidth="2" />
        <text x="100" y="118" textAnchor="middle" fontSize="56" fontWeight="800" fill="currentColor" fontFamily="Montserrat, sans-serif">Ex</text>
      </svg>
      <svg className="absolute inset-x-0 bottom-10 h-40 w-full text-[#FFC600]/[0.07]" viewBox="0 0 1200 160" fill="none" preserveAspectRatio="none">
        <path d="M0 40 C 300 140, 900 140, 1200 40" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function CtaSection({ locale = "tr" }: { locale?: Locale }) {
  const t = ctaText[locale];
  const quoteHref = localizeHref("/iletisim", locale);
  const productsHref = localizeHref("/urunler/kablo-rakor", locale);
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28" aria-labelledby="cta-heading">
      <Decor />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* ---- SOL ---- */}
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-9" style={{ backgroundColor: YELLOW }} />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#778C9A]">
              Adanex
            </span>
          </div>

          <h2
            id="cta-heading"
            className="mt-5 max-w-[16ch] font-[family-name:var(--font-montserrat)] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0F172A]"
          >
            {t.headlinePre}
            <span style={{ color: YELLOW }}>{t.headlineAccent}</span>{t.headlinePost}
          </h2>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#475569] sm:text-base">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={quoteHref}
              className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#FFC600] px-8 text-[15px] font-semibold text-[#0F172A] shadow-[0_14px_34px_-12px_rgba(255,198,0,0.6)] ring-1 ring-black/5 transition hover:brightness-[1.06] active:scale-[0.98]"
            >
              {t.getQuote}
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={productsHref}
              className="inline-flex h-[52px] items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-8 text-[15px] font-semibold text-[#0F172A] shadow-[0_10px_28px_-16px_rgba(15,23,42,0.3)] transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
            >
              {t.viewProducts}
            </a>
          </div>

          {/* trust indicators */}
          <ul className="mt-9 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {t.trust.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[14px] font-medium text-[#0F172A]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFC600]/15 text-[#0F172A] ring-1 ring-inset ring-[#FFC600]/40">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* rating — gerçek Google işletme yorumları */}
          <div className="mt-9 inline-flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-3.5 shadow-[0_14px_36px_-24px_rgba(15,23,42,0.3)]">
            <div className="flex items-center gap-0.5 text-[#FFC600]">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-4 w-4" />
              ))}
            </div>
            <span className="h-9 w-px bg-[#E5E7EB]" />
            <div className="flex flex-col leading-tight">
              <span className="text-[13px] font-bold text-[#0F172A]">{t.ratingTitle}</span>
              <span className="text-[12px] text-[#778C9A]">{t.ratingSub}</span>
            </div>
          </div>
        </div>

        {/* ---- SAĞ — katmanlı görsel kompozisyon ---- */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[32px] shadow-[0_50px_100px_-50px_rgba(15,23,42,0.6)] sm:max-w-lg">
            <Image
              src="/about-step-4.png"
              alt={t.imageAlt}
              fill
              sizes="(min-width:1024px) 560px, 100vw"
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/30 via-transparent to-transparent" />
          </div>

          {/* ATEX kartı — sol üst */}
          <div className="adx-anim-float absolute left-1 top-8 flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] sm:-left-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-[#FFC600]">
              <ShieldCheckIcon className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[13px] font-bold text-[#0F172A]">{t.atexTitle}</span>
              <span className="text-[11px] text-[#778C9A]">2014/34/EU · IEC 60079</span>
            </span>
          </div>

          {/* ürün vitrini kartı — sol orta */}
          <div className="adx-anim-float-slow absolute -left-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] sm:flex">
            <span className="px-1 text-[10px] font-semibold uppercase tracking-wider text-[#778C9A]">{t.productRange}</span>
            <div className="grid grid-cols-2 gap-2.5">
              {miniProducts.map((src) => (
                <span key={src} className="relative h-[4.5rem] w-[4.5rem] overflow-hidden rounded-xl bg-gradient-to-b from-white to-slate-100 ring-1 ring-[#E5E7EB]">
                  <Image src={src} alt="" fill sizes="72px" className="object-contain p-1.5" />
                </span>
              ))}
            </div>
          </div>

          {/* marka + istatistik kartı — sağ alt */}
          <div className="adx-anim-float absolute -bottom-6 right-0 w-[16rem] rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_30px_60px_-26px_rgba(15,23,42,0.4)] sm:-right-4">
            <div className="flex items-center gap-2.5 border-b border-[#E5E7EB] pb-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFC600] text-[#0F172A]">
                <BoltIcon className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold tracking-tight text-[#0F172A]">ADANEX</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#778C9A]">{t.brandSub}</span>
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 text-center">
              {t.stats.map((s) => (
                <div key={s.l} className="flex flex-col">
                  <span className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold text-[#0F172A]">{s.v}</span>
                  <span className="text-[10px] text-[#778C9A]">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
