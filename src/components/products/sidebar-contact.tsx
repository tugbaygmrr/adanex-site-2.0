import { site } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#F5C518";

const sidebarText = {
  tr: {
    aria: "İletişim",
    eyebrow: "İletişim",
    title: "Teklif veya teknik destek mi lazım?",
    desc: "Uzman ekibimiz doğru ürün seçimi ve hızlı tedarik için yanınızda. Hemen bize ulaşın.",
    hours: (h: string) => `Hafta içi ${h}`,
    cta: "İletişime Geç",
  },
  en: {
    aria: "Contact",
    eyebrow: "Contact",
    title: "Need a quote or technical support?",
    desc: "Our expert team is here for the right product selection and fast supply. Get in touch now.",
    hours: (h: string) => `Weekdays ${h}`,
    cta: "Get in Touch",
  },
} as const;

function Row({ icon, children, href }: { icon: React.ReactNode; children: React.ReactNode; href?: string }) {
  const cls = "flex items-start gap-2.5 text-[13.5px] font-semibold text-white transition hover:text-[#F5C518]";
  const inner = (
    <>
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-inset ring-white/15" style={{ color: YELLOW }} aria-hidden>
        {icon}
      </span>
      <span className="min-w-0 break-words leading-snug">{children}</span>
    </>
  );
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <div className="flex items-start gap-2.5 text-[13px] font-medium text-[#C7D2FE] leading-snug">{inner}</div>
  );
}

/** Kenar çubuğunda boş alanı dolduran büyük iletişim/teklif kutusu. */
export function SidebarContact({ locale = "tr" }: { locale?: Locale }) {
  const t = sidebarText[locale];
  const contactHref = localizeHref("/iletisim", locale);
  return (
    <div className="mt-8 hidden lg:flex lg:flex-1" aria-label={t.aria}>
      <div
        className="relative flex w-full flex-col overflow-hidden rounded-[26px] p-6 text-white shadow-[0_28px_52px_-24px_rgba(7,29,73,0.65)]"
        style={{ background: "linear-gradient(160deg, #071D49 0%, #0B295F 100%)" }}
      >
        {/* sarı glow vurgusu */}
        <span
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-30 blur-2xl"
          style={{ background: `radial-gradient(closest-side, ${YELLOW}, transparent 70%)` }}
          aria-hidden
        />
        <span
          className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(closest-side, #01ACD3, transparent 70%)" }}
          aria-hidden
        />
        {/* ince grid filigranı */}
        <span
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden
        />

        {/* başlık */}
        <span className="relative inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#9FB3D1]">
          <span className="h-px w-6" style={{ backgroundColor: YELLOW }} />
          {t.eyebrow}
        </span>
        <div className="relative mt-3 font-[family-name:var(--font-montserrat)] text-[19px] font-bold leading-tight">
          {t.title}
        </div>
        <p className="relative mt-2 text-[13px] leading-relaxed text-[#C7D2FE]/80">
          {t.desc}
        </p>

        <div className="relative my-5 h-px w-full bg-white/10" />

        {/* iletişim bilgileri */}
        <div className="relative flex flex-col gap-3.5">
          <Row
            href={`tel:${site.phoneTel}`}
            icon={
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
            }
          >
            {site.phone}
          </Row>
          <Row
            href={`mailto:${site.email}`}
            icon={
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            }
          >
            {site.email}
          </Row>
          <Row
            icon={
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            }
          >
            {t.hours(site.hours)}
          </Row>
          <Row
            icon={
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            }
          >
            {site.address}
          </Row>
        </div>

        {/* CTA — en altta */}
        <a
          href={contactHref}
          className="group relative mt-auto flex h-12 items-center justify-center gap-1.5 rounded-full pt-0 text-[14px] font-semibold text-[#071D49] shadow-[0_14px_30px_-12px_rgba(245,197,24,0.85)] transition hover:brightness-[1.05] active:scale-[0.98]"
          style={{ backgroundColor: YELLOW, marginTop: "1.5rem" }}
        >
          {t.cta}
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
