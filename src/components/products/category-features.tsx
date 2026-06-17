import type { Locale } from "@/i18n/config";

const YELLOW = "#F5C518";
const NAVY = "#071D49";

const HEX_CLIP = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

type IconKey =
  | "atex"
  | "shield"
  | "globe"
  | "support"
  | "grid"
  | "metal"
  | "seal"
  | "wrench";

function Icon({ k }: { k: IconKey }) {
  const p = { className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (k) {
    case "atex":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="Montserrat, sans-serif">Ex</text>
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <path d="M12 3 5 6v5.5c0 4.3 3 6.9 7 8.5 4-1.6 7-4.2 7-8.5V6l-7-3Z" />
          <path d="m9 12 2 2 4-4.5" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.4 3.8 5.6 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.6-3.8-9S9.5 5.4 12 3Z" />
        </svg>
      );
    case "support":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <rect x="4" y="4" width="7" height="7" rx="1" />
          <rect x="13" y="4" width="7" height="7" rx="1" />
          <rect x="4" y="13" width="7" height="7" rx="1" />
          <rect x="13" y="13" width="7" height="7" rx="1" />
        </svg>
      );
    case "metal":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <path d="M12 2 4 6v12l8 4 8-4V6l-8-4Z" />
          <path d="M12 6v12M8 8v8M16 8v8" />
        </svg>
      );
    case "seal":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <path d="M5 7c2-2 12-2 14 0-2 2-12 2-14 0Z" />
          <path d="M5 7v10c2 2 12 2 14 0V7" />
          <path d="M5 12c2 2 12 2 14 0" />
        </svg>
      );
    case "wrench":
      return (
        <svg viewBox="0 0 24 24" {...p} aria-hidden>
          <path d="M14.5 5.5a3.5 3.5 0 0 0-4.6 4.4L4 15.8 8.2 20l5.9-5.9a3.5 3.5 0 0 0 4.4-4.6l-2.3 2.3-2.1-.6-.6-2.1 2.3-2.3Z" />
        </svg>
      );
  }
}

function Hexagon({ k, dark }: { k: IconKey; dark?: boolean }) {
  return (
    <span className="relative inline-flex h-14 w-14 items-center justify-center" aria-hidden>
      <span className="absolute inset-0" style={{ clipPath: HEX_CLIP, backgroundColor: dark ? NAVY : `${YELLOW}1f` }} />
      <span className="absolute inset-[1.5px]" style={{ clipPath: HEX_CLIP, backgroundColor: dark ? NAVY : "#FFFFFF" }} />
      <span className="relative" style={{ color: dark ? YELLOW : NAVY }}>
        <Icon k={k} />
      </span>
    </span>
  );
}

const trust: Record<Locale, { title: string; sub: string; icon: IconKey }[]> = {
  tr: [
    { title: "ATEX & IECEx", sub: "Sertifikalı ürünler", icon: "atex" },
    { title: "Yüksek Güvenlik", sub: "Patlama korumalı tasarım", icon: "shield" },
    { title: "Yurt İçi & İhracat", sub: "Türkiye geneli + yurt dışı sevkiyat", icon: "globe" },
    { title: "7/24 Teknik Destek", sub: "Uzman mühendis ekibi", icon: "support" },
  ],
  en: [
    { title: "ATEX & IECEx", sub: "Certified products", icon: "atex" },
    { title: "High Safety", sub: "Explosion-protected design", icon: "shield" },
    { title: "Domestic & Export", sub: "Türkiye-wide + international shipping", icon: "globe" },
    { title: "24/7 Technical Support", sub: "Expert engineering team", icon: "support" },
  ],
};

const advantages: Record<Locale, { title: string; icon: IconKey }[]> = {
  tr: [
    { title: "Geniş Ürün Yelpazesi", icon: "grid" },
    { title: "Dayanıklı Malzeme", icon: "metal" },
    { title: "Yüksek Sızdırmazlık", icon: "seal" },
    { title: "Kolay Montaj", icon: "wrench" },
  ],
  en: [
    { title: "Wide Product Range", icon: "grid" },
    { title: "Durable Material", icon: "metal" },
    { title: "High Sealing", icon: "seal" },
    { title: "Easy Installation", icon: "wrench" },
  ],
};

/** SECTION 2 — Trust bar. */
export function TrustBar({ locale = "tr" }: { locale?: Locale }) {
  const trustItems = trust[locale];
  return (
    <section className="bg-white pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {trustItems.map((t) => (
            <div
              key={t.title}
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_18px_44px_-30px_rgba(7,29,73,0.5)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_56px_-26px_rgba(7,29,73,0.45)] sm:p-5"
            >
              <span className="absolute left-0 top-0 h-full w-1" style={{ backgroundColor: YELLOW }} />
              <Hexagon k={t.icon} />
              <span className="leading-tight">
                <span className="block text-[14px] font-bold text-[#071D49]">{t.title}</span>
                <span className="mt-0.5 block text-[12px] text-[#778C9A]">{t.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** SECTION 3 — Ürün avantajları (yatay şerit). */
export function Advantages({ locale = "tr" }: { locale?: Locale }) {
  const advantageItems = advantages[locale];
  return (
    <section className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/70 bg-slate-50/70 px-5 py-8 sm:px-10 sm:py-9">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {advantageItems.map((a) => (
              <div key={a.title} className="flex flex-col items-center gap-3 text-center">
                <Hexagon k={a.icon} dark />
                <span className="text-[14px] font-semibold leading-tight text-[#071D49]">{a.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
