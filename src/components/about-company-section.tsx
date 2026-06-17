import Image from "next/image";
import { localizeHref, type Locale } from "@/i18n/config";

/* ------------------------------------------------------------------ */
/* İkonlar                                                             */
/* ------------------------------------------------------------------ */

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Veri                                                                */
/* ------------------------------------------------------------------ */

const aboutCompanyText = {
  tr: {
    eyebrow: "Endüstriyel Çözümler",
    headline: ["Güvenilir Çözümler,", "Güçlü Altyapılar."],
    description:
      "Exproof ürünlerden EMT sistemlerine, kablo rakorlarından endüstriyel bağlantı ekipmanlarına kadar geniş ürün portföyümüzle endüstriyel projelerinize değer katıyoruz.",
    more: "Daha Fazlası",
    features: [
      { title: "Yüksek Kalite Standartları", desc: "Uluslararası sertifikalara sahip ürünler." },
      { title: "Geniş Ürün Yelpazesi", desc: "Exproof, EMT, rakor, spiral boru ve bağlantı ekipmanları." },
      { title: "Hızlı Teslimat", desc: "Güçlü tedarik ağı ile zamanında teslimat." },
      { title: "Teknik Destek", desc: "Uzman ekip ile profesyonel danışmanlık." },
    ],
    stats: [
      { value: "7", label: "Ürün Grubu" },
      { value: "10+", label: "Öne Çıkan Model" },
      { value: "ATEX", label: "Uyumlu Ürünler" },
      { value: "IECEx", label: "Standart Uyumu" },
      { value: "ALBATROX", label: "Exproof Fan Serisi" },
    ],
  },
  en: {
    eyebrow: "Industrial Solutions",
    headline: ["Reliable Solutions,", "Strong Infrastructures."],
    description:
      "From ex-proof products to EMT systems, from cable glands to industrial connection equipment, we add value to your industrial projects with our broad product portfolio.",
    more: "Learn More",
    features: [
      { title: "High Quality Standards", desc: "Products holding international certifications." },
      { title: "Wide Product Range", desc: "Ex-proof, EMT, glands, flexible conduit and connection equipment." },
      { title: "Fast Delivery", desc: "On-time delivery through a strong supply network." },
      { title: "Technical Support", desc: "Professional consultancy from an expert team." },
    ],
    stats: [
      { value: "7", label: "Product Groups" },
      { value: "10+", label: "Featured Models" },
      { value: "ATEX", label: "Compliant Products" },
      { value: "IECEx", label: "Standard Compliance" },
      { value: "ALBATROX", label: "Ex-Proof Fan Series" },
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Dekoratif arka plan — blueprint / dot grid / geometrik aksanlar     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Görsel kolaj — tek parça hazır kompozisyon                          */
/* ------------------------------------------------------------------ */

function Collage() {
  return (
    <div className="relative">
      <Image
        src="/about-collage.png"
        alt="Adanex endüstriyel tesis ve rafineri kompozisyonu"
        width={1550}
        height={1690}
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="h-auto w-full drop-shadow-[0_30px_60px_-34px_rgba(15,23,42,0.3)]"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bölüm                                                               */
/* ------------------------------------------------------------------ */

export function AboutCompanySection({ locale = "tr" }: { locale?: Locale }) {
  const t = aboutCompanyText[locale];
  return (
    <section
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="about-heading"
    >
      {/* hafif zemin dekoru */}
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-80 w-1/2 opacity-60 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(rgba(44,62,80,0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom left, #000, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom left, #000, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* sol — içerik */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#FFC600]" />
              <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#01ACD3]">
                {t.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#1f2c39]"
            >
              {t.headline[0]}
              <br />
              {t.headline[1]}
            </h2>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#5c6c7d] sm:text-base">
              {t.description}
            </p>

            {/* özellik listesi */}
            <ul className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {t.features.map(({ title, desc }) => (
                <li key={title} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#01ACD3]/10 text-[#01ACD3] ring-1 ring-inset ring-[#01ACD3]/25">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold leading-snug text-[#1f2c39]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-snug text-[#6b7a89]">
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                href={localizeHref("/hakkimizda", locale)}
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#FFC600] px-8 text-[15px] font-semibold text-[#1f2c39] shadow-[0_14px_34px_-12px_rgba(255,198,0,0.6)] ring-1 ring-black/5 transition hover:brightness-[1.06] active:scale-[0.98]"
              >
                {t.more}
                <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* sağ — kolaj */}
          <div className="lg:pl-4">
            <Collage />
          </div>
        </div>

        {/* yüzen istatistik barı */}
        <div className="relative mt-8 rounded-[30px] border border-slate-200/70 bg-white px-6 py-9 shadow-[0_34px_80px_-36px_rgba(15,23,42,0.3)] sm:px-10 lg:mt-10">
          <dl className="grid grid-cols-2 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
            {t.stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center px-2 text-center lg:border-l lg:border-slate-200/70 lg:first:border-l-0"
              >
                <dt className="font-[family-name:var(--font-montserrat)] text-[clamp(1.3rem,2.3vw,1.95rem)] font-bold leading-none tracking-tight text-[#1f2c39]">
                  {value}
                </dt>
                <dd className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#778C9A]">
                  {label}
                </dd>
                <span className="mt-3 h-0.5 w-7 rounded-full bg-[#FFC600]/70" />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
