import { site } from "@/lib/site";

const YELLOW = "#FFC600";
const NAVY = "#071D49";

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalCopy = {
  eyebrow: string;
  heroTitle: string;
  heroDesc: string;
  updatedLabel: string;
  updated: string;
  sections: LegalSection[];
  contactEyebrow: string;
  contactTitle: string;
  contactDesc: string;
  emailLabel: string;
  phoneLabel: string;
  addressLabel: string;
};

export function LegalPage({ copy }: { copy: LegalCopy }) {
  const { sections } = copy;
  return (
    <>
      {/* ===== HERO ===== */}
      <section
        className="relative overflow-hidden pb-16 pt-[calc(4.25rem+3.5rem)] sm:pb-20 lg:pb-24 lg:pt-[calc(4.25rem+5rem)]"
        style={{ background: `linear-gradient(160deg, ${NAVY} 0%, #0B295F 100%)` }}
      >
        {/* yumuşak sarı parıltı */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 opacity-[0.18]"
          style={{ background: `radial-gradient(closest-side, ${YELLOW}, transparent 70%)` }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-9" style={{ backgroundColor: YELLOW }} />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FFD24A]">
              {copy.eyebrow}
            </span>
            <span className="h-px w-9" style={{ backgroundColor: YELLOW }} />
          </div>
          <h1 className="mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.025em]" style={{ color: "#fff" }}>
            {copy.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#C7D2FE]/85 sm:text-base">
            {copy.heroDesc}
          </p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] text-[#C7D2FE]/90 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: YELLOW }} />
            {copy.updatedLabel} {copy.updated}
          </div>
        </div>
      </section>

      {/* ===== İÇERİK ===== */}
      <section className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="flex flex-col gap-12">
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="scroll-mt-28">
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-[family-name:var(--font-montserrat)] text-[14px] font-bold"
                    style={{ backgroundColor: `${YELLOW}1f`, color: NAVY, boxShadow: `inset 0 0 0 1px ${YELLOW}55` }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2
                    className="font-[family-name:var(--font-montserrat)] text-[clamp(1.25rem,2.4vw,1.6rem)] font-bold tracking-[-0.02em]"
                    style={{ color: NAVY }}
                  >
                    {s.title}
                  </h2>
                </div>

                <div className="mt-4 space-y-4 border-l-2 pl-[1.45rem] sm:pl-[1.6rem]" style={{ borderColor: `${YELLOW}40`, marginLeft: "1.1rem" }}>
                  {s.blocks.map((b, bi) => {
                    if (b.type === "p") {
                      return (
                        <p key={bi} className="text-[15px] leading-relaxed text-[#475569] sm:text-[15.5px]">
                          {b.text}
                        </p>
                      );
                    }
                    if (b.type === "h") {
                      return (
                        <p key={bi} className="pt-1 text-[14px] font-semibold" style={{ color: NAVY }}>
                          {b.text}
                        </p>
                      );
                    }
                    return (
                      <ul key={bi} className="space-y-2.5">
                        {b.items.map((it) => (
                          <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-[#475569]">
                            <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: YELLOW }} />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  })}
                </div>
              </article>
            ))}

            {/* ===== İLETİŞİM KARTI ===== */}
            <article id="iletisim" className="scroll-mt-28">
              <div
                className="overflow-hidden rounded-3xl p-7 sm:p-9"
                style={{ background: `linear-gradient(150deg, ${NAVY} 0%, #0B295F 100%)` }}
              >
                <div className="flex items-center gap-3">
                  <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FFD24A]">
                    {copy.contactEyebrow}
                  </span>
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-[clamp(1.3rem,2.6vw,1.8rem)] font-bold tracking-[-0.02em]" style={{ color: "#fff" }}>
                  {copy.contactTitle}
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#C7D2FE]/85">
                  {copy.contactDesc}
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 transition hover:border-[#FFC600]/40 hover:bg-white/[0.08]"
                  >
                    <span className="block text-[11px] uppercase tracking-wider text-[#C7D2FE]/60">{copy.emailLabel}</span>
                    <span className="mt-1 block text-[14px] font-semibold text-white">{site.email}</span>
                  </a>
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 transition hover:border-[#FFC600]/40 hover:bg-white/[0.08]"
                  >
                    <span className="block text-[11px] uppercase tracking-wider text-[#C7D2FE]/60">{copy.phoneLabel}</span>
                    <span className="mt-1 block text-[14px] font-semibold text-white">{site.phone}</span>
                  </a>
                  <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
                    <span className="block text-[11px] uppercase tracking-wider text-[#C7D2FE]/60">{copy.addressLabel}</span>
                    <span className="mt-1 block text-[14px] font-semibold leading-snug text-white">{site.address}</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
