import type { Locale } from "@/i18n/config";

const YELLOW = "#F5C518";

const aboutText = {
  tr: { eyebrow: "Genel Bakış" },
  en: { eyebrow: "Overview" },
} as const;

export function CategoryAbout({
  title,
  about,
  locale = "tr",
}: {
  title: string;
  about: { lead: string; body: string[] };
  locale?: Locale;
}) {
  const t = aboutText[locale];
  return (
    <section className="relative overflow-hidden py-10 sm:py-12" style={{ background: "linear-gradient(160deg, #071D49 0%, #0B295F 100%)" }}>
      {/* lacivert kareli grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
          {/* sol — başlık */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              <span className="h-px w-7" style={{ backgroundColor: YELLOW }} />
              {t.eyebrow}
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold leading-tight tracking-[-0.02em]" style={{ color: "#fff" }}>
              {title}
            </h2>
          </div>

          {/* sağ — metin */}
          <div>
            <p className="border-l-2 pl-4 text-justify text-[16px] font-semibold leading-relaxed text-white [hyphens:auto] sm:text-[17px]" style={{ borderColor: YELLOW }}>
              {about.lead}
            </p>
            <div className="mt-5 space-y-4 text-justify text-[14.5px] leading-relaxed text-white [hyphens:auto]">
              {about.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
