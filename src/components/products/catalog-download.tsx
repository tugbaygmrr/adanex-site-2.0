import { site } from "@/lib/site";
import type { Locale } from "@/i18n/config";

const YELLOW = "#F5C518";

const catalogText = {
  tr: {
    title: "Kataloğu İndirin",
    desc: (cat: string) =>
      `Tüm ${cat.toLocaleLowerCase("tr")} PDF kataloğunu inceleyin; teknik ölçü, sertifika ve model bilgilerine ulaşın.`,
    button: "PDF Kataloğu İndir",
  },
  en: {
    title: "Download the Catalog",
    desc: (cat: string) =>
      `Browse the full ${cat} PDF catalog; access technical dimensions, certifications and model details.`,
    button: "Download PDF Catalog",
  },
} as const;

export function CatalogDownload({ title, locale = "tr" }: { title: string; locale?: Locale }) {
  const t = catalogText[locale];
  return (
    <section id="katalog" className="scroll-mt-24 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl px-6 py-9 sm:px-10 sm:py-10"
          style={{ background: "linear-gradient(135deg, #071D49 0%, #0B295F 55%, #0E3470 100%)" }}
        >
          {/* teknik grid deseni */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage:
                "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage: "radial-gradient(circle at 15% 50%, black, transparent 72%)",
            }}
            aria-hidden
          />
          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08] ring-1 ring-inset ring-white/10" aria-hidden>
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke={YELLOW} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 3h7l4 4v14H7z" />
                  <path d="M14 3v4h4" />
                  <path d="M11 12v5m0 0 2-2m-2 2-2-2" />
                </svg>
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-montserrat)] text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-tight tracking-[-0.02em]" style={{ color: "#fff" }}>
                  {t.title}
                </h2>
                <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#C7D2FE]/80">
                  {t.desc(title)}
                </p>
              </div>
            </div>
            <a
              href={site.catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold text-[#071D49] shadow-[0_16px_36px_-14px_rgba(245,197,24,0.7)] transition hover:brightness-[1.05] active:scale-[0.98]"
              style={{ backgroundColor: YELLOW }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
              </svg>
              {t.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
