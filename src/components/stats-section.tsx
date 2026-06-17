import type { ReactNode } from "react";

type StatCard = {
  readonly value: string;
  readonly label: string;
  readonly hint: string;
  readonly Icon: (props: { className?: string }) => ReactNode;
  readonly Ghost: (props: { className?: string }) => ReactNode;
};

type Feature = {
  readonly label: string;
  readonly Icon: (props: { className?: string }) => ReactNode;
};

function CubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <path
        d="M16 4 27 10v12L16 28 5 22V10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M5 10l11 6 11-6M16 16v12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldExIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <path
        d="M16 4 5 7v8c0 6.5 4.6 11.4 11 13 6.4-1.6 11-6.5 11-13V7z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <text
        x="16"
        y="20"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="currentColor"
        fontFamily="Montserrat, sans-serif"
      >
        Ex
      </text>
    </svg>
  );
}

function LampIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <path
        d="M11 5h10l-1 4H12zM10 9h12l-2 10H12zM14 19h4v5h-4zM12 28h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DocIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      <path
        d="M9 4h10l5 5v19H9z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M19 4v5h5M13 14h8M13 18h8M13 22h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CubeGhost({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      <path
        d="M100 22 168 56v88L100 178 32 144V56z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M32 56l68 34 68-34M100 90v88" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="100" cy="90" r="6" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

function HexExGhost({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      <path
        d="M100 20 168 60v80L100 180 32 140V60z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M100 50 145 76v48L100 150 55 124V76z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <text
        x="100"
        y="115"
        textAnchor="middle"
        fontSize="34"
        fontWeight="800"
        fill="currentColor"
        fontFamily="Montserrat, sans-serif"
      >
        Ex
      </text>
    </svg>
  );
}

function FanGhost({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      <circle cx="100" cy="100" r="14" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M100 86c-22-6-46 2-58 22 18 6 38 0 50-14M100 114c22 6 46-2 58-22-18-6-38 0-50 14M86 100c-6 22 2 46 22 58 6-18 0-38-14-50M114 100c6-22-2-46-22-58-6 18 0 38 14 50"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.6" />
    </svg>
  );
}

function CatalogGhost({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden>
      <path
        d="M52 28h66l30 30v118H52z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M118 28v30h30" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M70 84h70M70 100h70M70 116h60M70 132h70M70 148h45"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="158" cy="148" r="14" stroke="currentColor" strokeWidth="2.5" />
      <path d="M158 142v12M152 148h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function ShieldFeatureIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3 4 5.5v5.7C4 16.3 7.4 20.3 12 21.5c4.6-1.2 8-5.2 8-10.3V5.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="m9 12 2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BadgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
      <path d="m8 14-2 7 6-3 6 3-2-7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m9.5 9 1.8 1.8L15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 14v-2a8 8 0 1 1 16 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1zM17 20a4 4 0 0 1-4 4h-1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const stats: readonly StatCard[] = [
  {
    value: "7",
    label: "Ürün grubu",
    hint: "Kablo rakordan exproofa geniş ürün yelpazesi",
    Icon: CubeIcon,
    Ghost: CubeGhost,
  },
  {
    value: "Ex / ATEX",
    label: "Uyumluluk",
    hint: "Tehlikeli alan sınıflarına tam uyum",
    Icon: ShieldExIcon,
    Ghost: HexExGhost,
  },
  {
    value: "ALBATROX",
    label: "Öne çıkan seriler",
    hint: "Exproof fan ve aydınlatma çözümlerinde uzmanlık",
    Icon: LampIcon,
    Ghost: FanGhost,
  },
  {
    value: "10+",
    label: "Öne çıkan model",
    hint: "Katalogda öne çıkan 10+ ürün",
    Icon: DocIcon,
    Ghost: CatalogGhost,
  },
];

const features: readonly Feature[] = [
  { label: "Yüksek Güvenlik", Icon: ShieldFeatureIcon },
  { label: "Sertifikalı Kalite", Icon: BadgeIcon },
  { label: "Uzun Ömürlü Performans", Icon: ClockIcon },
  { label: "Uzman Destek", Icon: HeadsetIcon },
];

export function StatsSection() {
  return (
    <section
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-14 sm:py-16 lg:py-20"
      aria-labelledby="stats-heading"
    >

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center rounded-full border border-[#FFC600]/40 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFC600] shadow-[0_4px_18px_-10px_rgba(255,198,0,0.5)] backdrop-blur">
              Kurumsal özet
            </span>
            <h2
              id="stats-heading"
              className="mt-4 max-w-2xl font-[family-name:var(--font-montserrat)] text-[clamp(1.65rem,3.6vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-[#1e293b]"
            >
              Endüstriyel elektrikte{" "}
              <span className="bg-gradient-to-r from-[#FFC600] via-[#01ACD3] to-[#FFC600] bg-clip-text text-transparent">
                güvenilir çözüm ortağınız
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:border-l lg:border-[#FFC600]/30 lg:pl-8">
            <p className="text-sm leading-relaxed text-[#5c6c7d] sm:text-[15px]">
              Tecrübemiz, sertifikalarımız ve geniş ürün gamımızla; zorlu
              endüstriyel koşullarda bile kesintisiz enerji ve maksimum güvenlik
              sunuyoruz.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {stats.map(({ value, label, hint, Icon, Ghost }) => (
            <article
              key={label}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#FFC600]/30 bg-gradient-to-br from-white via-[#FFC600]/[0.04] to-[#FFC600]/[0.12] p-5 shadow-[0_10px_30px_-18px_rgba(255,198,0,0.45)] transition hover:-translate-y-0.5 hover:border-[#FFC600]/55 hover:shadow-[0_18px_40px_-18px_rgba(255,198,0,0.55)] sm:p-6"
            >
              <Ghost className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 text-[#FFC600]/22 transition group-hover:text-[#FFC600]/35 sm:h-44 sm:w-44" />

              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFC600] via-[#01ACD3] to-[#FFC600]/40 text-[#2C3E50] ring-1 ring-[#FFC600]/40 shadow-[0_4px_14px_-6px_rgba(255,198,0,0.5)]">
                <Icon className="h-6 w-6" />
              </span>

              <p className="relative mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(1.4rem,3vw,1.85rem)] font-bold leading-none tracking-tight text-[#1e293b]">
                {value}
              </p>
              <p className="relative mt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#778C9A]">
                {label}
              </p>
              <p className="relative mt-2 text-xs leading-snug text-[#5c6c7d] sm:text-[13px]">
                {hint}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#FFC600]/30 bg-white/70 px-4 py-4 shadow-[0_10px_30px_-22px_rgba(255,198,0,0.5)] backdrop-blur sm:px-6 sm:py-5">
          <ul className="grid grid-cols-2 gap-y-3 sm:grid-cols-4 sm:gap-x-4">
            {features.map(({ label, Icon }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-[12px] font-semibold text-[#1e293b] sm:justify-center sm:text-[13px]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFC600]/15 text-[#778C9A] ring-1 ring-[#FFC600]/30">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
