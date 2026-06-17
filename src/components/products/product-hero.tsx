import Link from "next/link";
import { ProductGallery } from "@/components/products/product-gallery";
import { site } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#F5C518";

const heroText = {
  tr: {
    home: "Anasayfa",
    products: "Ürünler",
    statDust: "Toz ve su koruması",
    statBody: "Gövde malzemesi",
    statCert: "Uluslararası sertifikalar",
    statTemp: "Çalışma sıcaklığı",
    materialFallback: "Pirinç / Polyamid",
    certAtex: "ATEX / IECEx",
    certIndustrial: "CE / Endüstriyel",
    quote: "Teklif Al",
    catalog: "Katalog İndir",
  },
  en: {
    home: "Home",
    products: "Products",
    statDust: "Dust and water protection",
    statBody: "Body material",
    statCert: "International certifications",
    statTemp: "Operating temperature",
    materialFallback: "Brass / Polyamide",
    certAtex: "ATEX / IECEx",
    certIndustrial: "CE / Industrial",
    quote: "Request a Quote",
    catalog: "Download Catalog",
  },
} as const;

export type Cert = { label: string; color?: string };

type StatIconKey = "drop" | "metal" | "cert" | "temp";
function StatIcon({ k }: { k: StatIconKey }) {
  const p = { className: "h-5 w-5", fill: "none", stroke: YELLOW, strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (k === "drop") return (<svg viewBox="0 0 24 24" {...p} aria-hidden><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" /></svg>);
  if (k === "metal") return (<svg viewBox="0 0 24 24" {...p} aria-hidden><path d="M12 2 4 6v12l8 4 8-4V6l-8-4Z" /><path d="M12 6v12M8 8v8M16 8v8" /></svg>);
  if (k === "cert") return (<svg viewBox="0 0 24 24" {...p} aria-hidden><circle cx="12" cy="9" r="5" /><path d="m9 13-2 8 5-3 5 3-2-8" /></svg>);
  return (<svg viewBox="0 0 24 24" {...p} aria-hidden><path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0Z" /></svg>);
}

function Background() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* kareli grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "46px 46px",
        }}
      />
      <div
        className="absolute right-[8%] top-[6%] h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${YELLOW}40, transparent 70%)` }}
      />
      <div
        className="absolute -left-10 bottom-0 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #01ACD3, transparent 70%)" }}
      />
    </div>
  );
}

export function ProductHero({
  catTitle,
  catSlug,
  code,
  name,
  summary,
  image,
  certs,
  ip,
  material,
  temp,
  atex,
  locale = "tr",
}: {
  catTitle: string;
  catSlug: string;
  code: string;
  name: string;
  summary: string;
  image: string;
  certs: Cert[];
  ip?: string;
  material?: string;
  temp?: string;
  atex: boolean;
  locale?: Locale;
}) {
  const t = heroText[locale];
  const stats: { v: string; l: string; icon: StatIconKey }[] = [
    { v: ip ?? "IP 68", l: t.statDust, icon: "drop" },
    { v: material ?? t.materialFallback, l: t.statBody, icon: "metal" },
    { v: atex ? t.certAtex : t.certIndustrial, l: t.statCert, icon: "cert" },
    { v: temp ?? "-40°C / +80°C", l: t.statTemp, icon: "temp" },
  ];
  return (
    <section
      className="relative overflow-hidden pt-[calc(4.25rem+0.25rem)] pb-10 sm:pb-12 lg:pt-[calc(4.25rem+0.5rem)] lg:pb-14"
      style={{ background: "linear-gradient(160deg, #071D49 0%, #0B295F 60%, #0E3470 100%)" }}
    >
      <Background />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#C7D2FE]/70" aria-label="breadcrumb">
          <Link href={localizeHref("/", locale)} className="transition hover:text-white">{t.home}</Link>
          <span aria-hidden>/</span>
          <span>{t.products}</span>
          <span aria-hidden>/</span>
          <Link href={localizeHref(`/urunler/${catSlug}`, locale)} className="transition hover:text-white">{catTitle}</Link>
          <span aria-hidden>/</span>
          <span className="font-semibold text-white">{code}</span>
        </nav>

        <div className="mt-1 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* sol — galeri */}
          <ProductGallery image={image} name={name} />

          {/* sağ — bilgi */}
          <div className="lg:pt-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#5EC8E5]">
              {catTitle} <span className="text-white/40">•</span>{" "}
              <span style={{ color: YELLOW }}>{code}</span>
            </span>
            <h1
              className="mt-3 max-w-xl font-[family-name:var(--font-montserrat)] text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.025em]"
              style={{ color: "#fff" }}
            >
              {name}
            </h1>

            {/* sertifika rozetleri */}
            <div className="mt-5 flex flex-wrap gap-2">
              {certs.map((c) =>
                c.color ? (
                  <span key={c.label} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold text-white" style={{ backgroundColor: c.color }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                    {c.label}
                  </span>
                ) : (
                  <span key={c.label} className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 font-mono text-[12px] font-bold uppercase tracking-wide text-white">
                    {c.label}
                  </span>
                ),
              )}
            </div>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#C7D2FE]/85">{summary}</p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={localizeHref("/iletisim", locale)}
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold text-[#071D49] shadow-[0_16px_36px_-14px_rgba(245,197,24,0.7)] ring-1 ring-black/5 transition hover:brightness-[1.04] active:scale-[0.98]"
                style={{ backgroundColor: YELLOW }}
              >
                {t.quote}
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href={site.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 text-[15px] font-semibold text-white transition hover:border-white/50 hover:bg-white/10 active:scale-[0.98]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
                </svg>
                {t.catalog}
              </a>
            </div>
          </div>
        </div>

        {/* hero istatistikleri — mobilde butonların altında boşlukla; masaüstünde galeri altına tucklanır */}
        <div className="mt-10 grid grid-cols-2 gap-3 lg:-mt-6 lg:grid-cols-4 lg:gap-4">
          {stats.map((s) => (
            <div key={s.l} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
              <span className="absolute left-0 top-0 h-full w-1" style={{ backgroundColor: YELLOW }} />
              <StatIcon k={s.icon} />
              <div className="mt-2.5 font-[family-name:var(--font-montserrat)] text-[clamp(1.05rem,1.7vw,1.3rem)] font-bold text-white">{s.v}</div>
              <div className="mt-0.5 text-[12px] text-[#C7D2FE]/70">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
