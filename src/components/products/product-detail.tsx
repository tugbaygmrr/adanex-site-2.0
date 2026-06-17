import Image from "next/image";
import Link from "next/link";
import { type Product, type Spec, type Zone } from "@/lib/products";
import { type ProductTable } from "@/lib/product-tables";
import { site } from "@/lib/site";
import { localizeHref, type Locale } from "@/i18n/config";
import { DragScroll } from "@/components/products/drag-scroll";

const YELLOW = "#F5C518";
const NAVY = "#071D49";

const detailText = {
  tr: {
    overviewEyebrow: "Ürün Açıklaması",
    overviewTitle: "Genel Bakış",
    specsLabel: "Teknik Özellikler",
    specsNote:
      "* Diğer ölçü, diş tipi ve sertifikasyon detayları için teknik ekibimizle iletişime geçiniz.",
    tablesEyebrow: "Ölçü Tablosu",
    tablesTitle: "Modeller, Kodlar ve Ölçüler",
    tablesNote:
      "* Stok kodları ve ölçüler bilgilendirme amaçlıdır. Güncel stok ve sipariş için teknik ekibimizle iletişime geçiniz.",
    appEyebrow: "Kullanım",
    appTitle: "Uygulama Alanları",
    zoneEyebrow: "ATEX",
    zoneTitle: "Zone Uyumluluk",
    compatEyebrow: "Tamamlayıcı",
    compatTitle: "Uyumlu Ürünler",
    ctaTitle: "Doğru ürünü bulamadınız?",
    ctaDesc: "Uzman ekibimiz size yardımcı olsun. Projenize en uygun ürünü birlikte belirleyelim.",
    ctaButton: "Uzmanla Görüş",
  },
  en: {
    overviewEyebrow: "Product Description",
    overviewTitle: "Overview",
    specsLabel: "Specifications",
    specsNote:
      "* For other dimensions, thread types and certification details, please contact our technical team.",
    tablesEyebrow: "Dimension Table",
    tablesTitle: "Models, Codes and Dimensions",
    tablesNote:
      "* Stock codes and dimensions are for information purposes only. For current stock and orders, please contact our technical team.",
    appEyebrow: "Usage",
    appTitle: "Applications",
    zoneEyebrow: "ATEX",
    zoneTitle: "Zone Compatibility",
    compatEyebrow: "Complementary",
    compatTitle: "Compatible Products",
    ctaTitle: "Couldn't find the right product?",
    ctaDesc: "Let our expert team help you. We'll determine the most suitable product for your project together.",
    ctaButton: "Talk to an Expert",
  },
} as const;

/* ===================== bölüm başlığı ===================== */
function SectionHead({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-8">
      {eyebrow ? (
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#778C9A]">{eyebrow}</span>
      ) : null}
      <h2
        className="mt-2 font-[family-name:var(--font-montserrat)] text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold leading-tight tracking-[-0.02em]"
        style={{ color: NAVY }}
      >
        {title}
      </h2>
    </div>
  );
}

/* ===================== AÇIKLAMA + TEKNİK ÖZELLİKLER ===================== */
export function ProductOverview({ description, specs, locale = "tr" }: { description?: string; specs: Spec[]; locale?: Locale }) {
  const t = detailText[locale];
  const paragraphs = (description ?? "").split("\n\n").filter(Boolean);
  if (paragraphs.length === 0 && specs.length === 0) return null;
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          {/* açıklama */}
          <div>
            <SectionHead eyebrow={t.overviewEyebrow} title={t.overviewTitle} />
            <div className="space-y-4 text-[15px] leading-relaxed text-[#475569]">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {/* teknik özellikler tablosu */}
          {specs.length > 0 ? (
            <div className="lg:pt-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#778C9A]">{t.specsLabel}</span>
              <dl className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
                {specs.map((s, i) => (
                  <div key={`${s.label}-${i}`} className={`grid grid-cols-[auto_1fr] gap-4 px-4 py-3 text-[13.5px] ${i % 2 ? "bg-white" : "bg-slate-50/70"}`}>
                    <dt className="font-semibold text-[#071D49]">{s.label}</dt>
                    <dd className="text-right text-[#475569]">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[12px] leading-relaxed text-[#778C9A]">
                {t.specsNote}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ===================== ÖLÇÜ / KOD TABLOLARI ===================== */
export function ProductTables({ tables, locale = "tr" }: { tables?: ProductTable[]; locale?: Locale }) {
  const t = detailText[locale];
  if (!tables || tables.length === 0) return null;
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={t.tablesEyebrow} title={t.tablesTitle} />
        <div className="space-y-8">
          {tables.map((t, ti) => (
            <div key={ti}>
              {t.caption ? <h3 className="mb-2 text-[14px] font-bold text-[#071D49]">{t.caption}</h3> : null}
            <DragScroll
              className="overflow-x-auto overscroll-x-contain rounded-2xl border border-slate-200 shadow-[0_18px_44px_-34px_rgba(7,29,73,0.5)] [-webkit-overflow-scrolling:touch] [touch-action:pan-x_pan-y] [cursor:grab]"
            >
              <table className="w-full min-w-[640px] border-collapse text-[12.5px]">
                <thead>
                  <tr style={{ backgroundColor: NAVY }}>
                    {t.columns.map((c, i) => (
                      <th key={i} className="whitespace-nowrap px-3 py-2.5 text-center font-semibold text-white">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((r, ri) =>
                    r.length === 1 ? (
                      <tr key={ri}>
                        <td colSpan={t.columns.length} className="px-3 py-2 font-bold text-[#071D49]" style={{ backgroundColor: `${YELLOW}22` }}>
                          {r[0]}
                        </td>
                      </tr>
                    ) : (
                      <tr key={ri} className={ri % 2 ? "bg-white" : "bg-slate-50/60"}>
                        {t.columns.map((_, ci) => (
                          <td key={ci} className={`whitespace-nowrap px-3 py-2 text-center ${ci === 0 ? "font-semibold text-[#071D49]" : "text-[#475569]"}`}>
                            {r[ci] ?? ""}
                          </td>
                        ))}
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </DragScroll>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] leading-relaxed text-[#778C9A]">
          {t.tablesNote}
        </p>
      </div>
    </section>
  );
}

/* ===================== UYGULAMA ALANLARI ===================== */
function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

/** Uygulama alanına göre alakalı ikon — metindeki anahtar kelimeye göre seçilir. */
function Ico({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}
type IconCmp = (p: { className?: string }) => React.ReactElement;
const PanelIcon: IconCmp = ({ className }) => (<Ico className={className}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h5M8 11h5M8 15h3" /><circle cx="16.4" cy="7" r="0.8" /></Ico>);
const AutomationIcon: IconCmp = ({ className }) => (<Ico className={className}><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></Ico>);
const LightingIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M9.5 18h5M10.5 21h3" /><path d="M12 3a6 6 0 0 0-3.8 10.6c.6.5 1 1.3 1.1 2.4h5.4c.1-1.1.5-1.9 1.1-2.4A6 6 0 0 0 12 3Z" /></Ico>);
const SolarIcon: IconCmp = ({ className }) => (<Ico className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" /></Ico>);
const TelecomIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M12 9v12M8.5 21h7" /><path d="M6 8a8 8 0 0 1 12 0M8.7 9.8a5 5 0 0 1 6.6 0" /><circle cx="12" cy="7" r="1" /></Ico>);
const SecurityIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M12 3l7 3v5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6z" /><path d="m9 12 2 2 4-4" /></Ico>);
const MarineIcon: IconCmp = ({ className }) => (<Ico className={className}><circle cx="12" cy="5" r="2" /><path d="M12 7v13M5 12a7 7 0 0 0 14 0M8.5 11H5M19 11h-3.5" /></Ico>);
const ChemicalIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" /><path d="M7.5 15h9" /></Ico>);
const SensorIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M3 12h3.5l2-6 4 13 2.5-7H21" /></Ico>);
const WaterIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" /></Ico>);
const GroundingIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M12 3v9" /><path d="M5 12h14M7.5 16h9M10 20h4" /></Ico>);
const BendIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M6 4v6a8 8 0 0 0 8 8h2" /><path d="m13 15 4 3-4 3" /></Ico>);
const FlexIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M3 9c2-3 4-3 6 0s4 3 6 0 4-3 6 0" /><path d="M3 15c2-3 4-3 6 0s4 3 6 0 4-3 6 0" /></Ico>);
const ClampIcon: IconCmp = ({ className }) => (<Ico className={className}><rect x="4" y="9" width="16" height="6" rx="3" /><path d="M9 9V6M15 9V6M9 18v-3M15 18v-3" /></Ico>);
const BuildingIcon: IconCmp = ({ className }) => (<Ico className={className}><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-3h4v3" /></Ico>);
const PipeIcon: IconCmp = ({ className }) => (<Ico className={className}><rect x="2" y="8" width="20" height="8" rx="4" /><path d="M8 8v8M16 8v8" /></Ico>);
const CableIcon: IconCmp = ({ className }) => (<Ico className={className}><path d="M3 12h6" /><rect x="9" y="8" width="7" height="8" rx="2" /><path d="M16 10h4M16 14h4" /></Ico>);

const APP_ICON_RULES: [RegExp, IconCmp][] = [
  [/güneş|solar|inverter|enerji/i, SolarIcon],
  [/cctv|güvenlik|kamera/i, SecurityIcon],
  [/telekom|anten|sinyal/i, TelecomIcon],
  [/aydınlat|ışık|projektör|armatür|lamba|direk/i, LightingIcon],
  [/denizci|gemi|marin|marina/i, MarineIcon],
  [/kimya|petrol|rafineri|proses tesis/i, ChemicalIcon],
  [/otomasyon|makine|cnc|robot|proses/i, AutomationIcon],
  [/sensör|motor|pompa|saha ekip/i, SensorIcon],
  [/topraklama/i, GroundingIcon],
  [/dönüş|dirsek|köşe|bükme|büküm|açılı/i, BendIcon],
  [/spiral|liquidtight|flex/i, FlexIcon],
  [/asma|sabitle|kelepçe|kelepce|kroşe|krose/i, ClampIcon],
  [/keskin|temas|aşınma|yıpran|hasar/i, SecurityIcon],
  [/kablo koruma|izolasyon|sonland|kablo geç|kablo koru/i, CableIcon],
  [/pano|panel/i, PanelIcon],
  [/buat|kutu|kabin|muhafaza/i, PanelIcon],
  [/boru|tesisat|montaj|güzergah|geçiş|kablo hat|hatlar/i, PipeIcon],
  [/iç ve dış|dış mekan|iç mekan|otopark|depo|ticari|konut|bina/i, BuildingIcon],
  [/yer altı|waterproof|nem|ıslak|su\b/i, WaterIcon],
];
function pickAppIcon(label: string): IconCmp {
  for (const [re, Icon] of APP_ICON_RULES) if (re.test(label)) return Icon;
  return PinIcon;
}

export function ApplicationAreas({ applications, locale = "tr" }: { applications?: string[]; locale?: Locale }) {
  const t = detailText[locale];
  if (!applications || applications.length === 0) return null;
  return (
    <section className="bg-slate-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={t.appEyebrow} title={t.appTitle} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((a) => {
            const Icon = pickAppIcon(a);
            return (
              <div
                key={a}
                className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_16px_40px_-30px_rgba(7,29,73,0.5)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#071D49]" style={{ backgroundColor: `${YELLOW}22`, boxShadow: `inset 0 0 0 1px ${YELLOW}55` }}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-[13.5px] font-medium leading-snug text-[#071D49] first-letter:uppercase">{a}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== ZONE UYUMLULUK ===================== */
const ZONES_7: { id: string; label: string; color: string }[] = [
  { id: "0", label: "Zone 0", color: "#E5484D" },
  { id: "1", label: "Zone 1", color: "#F76808" },
  { id: "2", label: "Zone 2", color: "#46A758" },
  { id: "20", label: "Zone 20", color: "#01ACD3" },
  { id: "21", label: "Zone 21", color: "#3E63DD" },
  { id: "22", label: "Zone 22", color: "#0B295F" },
  { id: "safe", label: "Safe Area", color: "#46A758" },
];

function compatibleZones(zone: Zone): Set<string> {
  if (zone === "genel") return new Set(["safe"]);
  if (zone === "0") return new Set(["0", "1", "2", "20", "21", "22", "safe"]);
  if (zone === "1") return new Set(["1", "2", "21", "22", "safe"]);
  return new Set(["2", "22", "safe"]);
}

export function ZoneCompatibility({ zone, locale = "tr" }: { zone: Zone; locale?: Locale }) {
  const t = detailText[locale];
  const ok = compatibleZones(zone);
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={t.zoneEyebrow} title={t.zoneTitle} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {ZONES_7.map((z) => {
            const yes = ok.has(z.id);
            return (
              <div
                key={z.id}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
                  yes ? "border-slate-200 bg-white shadow-[0_16px_40px_-28px_rgba(7,29,73,0.5)]" : "border-slate-200/60 bg-slate-100/50"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: yes ? z.color : "#CBD5E1" }} />
                <span className={`text-[13px] font-bold ${yes ? "text-[#071D49]" : "text-[#94A3B8]"}`}>{z.label}</span>
                {yes ? (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#46A758]/15 text-[#46A758]" aria-label={locale === "en" ? "compatible" : "uyumlu"}>
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.2 4.2L19 7" /></svg>
                  </span>
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-400" aria-label={locale === "en" ? "incompatible" : "uyumsuz"}>
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== UYUMLU ÜRÜNLER (aynı kategoriden) ===================== */
export function CompatibleProducts({ products, current, locale = "tr" }: { products: Product[]; current: Product; locale?: Locale }) {
  const t = detailText[locale];
  const items = products
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => Number(b.zone === current.zone) - Number(a.zone === current.zone))
    .slice(0, 5);
  if (items.length === 0) return null;
  return (
    <section className="bg-slate-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={t.compatEyebrow} title={t.compatTitle} />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {items.map((p) => (
            <Link
              key={p.slug}
              href={localizeHref(`/urunler/${p.category}/${p.slug}`, locale)}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_16px_40px_-28px_rgba(7,29,73,0.5)] transition hover:-translate-y-1 hover:border-[#F5C518]/70 hover:shadow-[0_26px_56px_-24px_rgba(7,29,73,0.42)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
                <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 18vw, 50vw" className="object-cover transition duration-500 group-hover:scale-[1.05]" />
              </div>
              <div className="border-t border-slate-100 p-3.5">
                <span className="line-clamp-2 text-[13px] font-semibold text-[#071D49]">{p.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== ALT CTA ===================== */
export function DetailCta({ locale = "tr" }: { locale?: Locale }) {
  const t = detailText[locale];
  const contactHref = localizeHref("/iletisim", locale);
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-12" style={{ background: "linear-gradient(135deg, #071D49 0%, #0B295F 60%, #0E3470 100%)" }}>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.1]"
            style={{ backgroundImage: "linear-gradient(#FFFFFF 1px,transparent 1px),linear-gradient(90deg,#FFFFFF 1px,transparent 1px)", backgroundSize: "34px 34px", maskImage: "radial-gradient(circle at 78% 50%, black, transparent 72%)" }}
            aria-hidden
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-montserrat)] text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold leading-tight tracking-[-0.02em]" style={{ color: "#fff" }}>
                {t.ctaTitle}
              </h2>
              <p className="mt-2.5 max-w-md text-[14px] leading-relaxed text-[#C7D2FE]/80">
                {t.ctaDesc}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={contactHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold text-[#071D49] shadow-[0_16px_34px_-12px_rgba(245,197,24,0.6)] transition hover:brightness-[1.05] active:scale-[0.98]"
                style={{ backgroundColor: YELLOW }}
              >
                {t.ctaButton}
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <div className="flex flex-col gap-0.5 text-[13px] sm:items-end">
                <a href={`mailto:${site.email}`} className="font-semibold text-white transition hover:text-[#F5C518]">{site.email}</a>
                <a href={`tel:${site.phoneTel}`} className="text-[#C7D2FE]/80 transition hover:text-white">{site.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
