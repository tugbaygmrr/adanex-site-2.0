import { site } from "@/lib/site";
import { caveat } from "@/components/blog/editorial-kit";
import { localizeHref, type Locale } from "@/i18n/config";

const ctaText = {
  tr: {
    eyebrow: "Projeniz İçin",
    titleA: "Doğru çözümü",
    titleB: "birlikte bulalım.",
    desc: "Exproof ekipman, EMT sistemleri, kablo rakorları ve spiral borularda; saha sınıflandırmasından ürün seçimine kadar yanınızdayız.",
    quote: "Teklif Alın",
    catalog: "E-Kataloğu İndir",
  },
  en: {
    eyebrow: "For Your Project",
    titleA: "Let's find the right",
    titleB: "solution together.",
    desc: "From site classification to product selection, we are with you for ex-proof equipment, EMT systems, cable glands and flexible conduit.",
    quote: "Get a Quote",
    catalog: "Download E-Catalog",
  },
} as const;

/** Sade navy CTA — kareli arka plan, yazı + butonlar (dekoratif şekil yok). */
export function EditorialCta({ locale = "tr" }: { locale?: Locale }) {
  const t = ctaText[locale];
  const contactHref = localizeHref("/iletisim", locale);
  return (
    <section className="adx-cv relative overflow-hidden bg-[#071D49] py-14 sm:py-16" aria-labelledby="cta-final-heading">
      {/* kareli arka plan */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,197,24,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C518]/40 bg-[#F5C518]/10 px-4 py-1.5 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5C518]">
          {t.eyebrow}
        </span>

        <h2
          id="cta-final-heading"
          className={`${caveat.className} mt-6 text-[clamp(2.8rem,8vw,5.5rem)] font-bold leading-[0.95] text-white`}
        >
          {t.titleA}
          <br />
          <span className="text-[#F5C518]">{t.titleB}</span>
        </h2>

        <p className="mt-8 max-w-lg text-[16px] leading-relaxed text-white/75">
          {t.desc}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={contactHref}
            className="group inline-flex h-[56px] items-center justify-center gap-2 rounded-full bg-[#F5C518] px-9 text-[16px] font-bold text-[#071D49] shadow-[0_20px_44px_-14px_rgba(245,197,24,0.7)] transition hover:brightness-105 active:scale-[0.98]"
          >
            {t.quote}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5 transition group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a
            href={site.catalogUrl}
            className="inline-flex h-[56px] items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-9 text-[16px] font-semibold text-white backdrop-blur-sm transition hover:border-white/45 hover:bg-white/12 active:scale-[0.98]"
          >
            {t.catalog}
          </a>
        </div>

        {/* iletişim teaser */}
        <div className="mt-10 flex flex-col items-center gap-2 border-t border-white/10 pt-6">
          <p className="font-[family-name:var(--font-montserrat)] text-[12px] font-semibold uppercase tracking-[0.22em] text-white/45">
            {site.name} · {site.tagline}
          </p>
          <p className="text-[13px] text-white/55">
            {site.phone} · {site.email}
          </p>
        </div>
      </div>
    </section>
  );
}
