"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SidebarContact } from "@/components/products/sidebar-contact";
import {
  getZoneInfo,
  productCode,
  specValue,
  zoneInfo,
  type Category,
  type Product,
  type Zone,
} from "@/lib/products";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#F5C518";
const NAVY = "#071D49";

const listingText = {
  tr: {
    allProducts: "Tüm Ürünler",
    categories: "Kategoriler",
    productWord: "Ürün",
    gridAria: "Izgara görünüm",
    listAria: "Liste görünüm",
    standard: "Standart",
    details: "Detayları Gör",
    empty: "Bu filtreye uygun ürün bulunamadı.",
    sorts: { new: "Yeni Eklenenler", az: "A-Z", pop: "Popüler" },
  },
  en: {
    allProducts: "All Products",
    categories: "Categories",
    productWord: "Products",
    gridAria: "Grid view",
    listAria: "List view",
    standard: "Standard",
    details: "View Details",
    empty: "No products match this filter.",
    sorts: { new: "Newest", az: "A-Z", pop: "Popular" },
  },
} as const;

type Indexed = Product & { code: string };
type Facet = { id: string; label: string; color?: string; match: (p: Product) => boolean };

const ZONE_FACET_ORDER: Zone[] = ["genel", "0", "1", "2"];

/** Sol menü facet'leri — ATEX bölgesine (Genel / Zone 0 / 1 / 2) göre, yalnızca üründe bulunanlar. */
function buildFacets(products: Product[], locale: Locale): Facet[] {
  const zi = getZoneInfo(locale);
  const facets: Facet[] = [
    { id: "all", label: listingText[locale].allProducts, match: () => true },
  ];
  for (const z of ZONE_FACET_ORDER) {
    if (products.some((p) => p.zone === z)) {
      facets.push({
        id: `zone-${z}`,
        label: zi[z].label,
        color: zoneInfo[z].color,
        match: (p) => p.zone === z,
      });
    }
  }
  return facets;
}

const SORT_IDS = ["new", "az", "pop"] as const;
type SortId = (typeof SORT_IDS)[number];

function GridIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function ListIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
      <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
    </svg>
  );
}
function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ProductCard({ p, list, locale }: { p: Indexed; list?: boolean; locale: Locale }) {
  const t = listingText[locale];
  const zi = getZoneInfo(locale);
  const z = { label: zi[p.zone].label, color: zoneInfo[p.zone].color };
  const ip = specValue(p, "sızdırmazlık") ?? specValue(p, "koruma");
  const material = specValue(p, "hammadde") ?? specValue(p, "malzeme");
  const atex = p.zone !== "genel";

  return (
    <Link
      href={localizeHref(`/urunler/${p.category}/${p.slug}`, locale)}
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_18px_44px_-30px_rgba(7,29,73,0.5)] transition duration-300 hover:-translate-y-1.5 hover:border-[#F5C518]/70 hover:shadow-[0_30px_60px_-24px_rgba(7,29,73,0.42)] ${
        list ? "flex items-center gap-5 p-4" : "flex flex-col"
      }`}
    >
      {/* glow */}
      <span
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${YELLOW}40` }}
        aria-hidden
      />
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 ${
          list ? "h-40 w-40 shrink-0 rounded-xl sm:h-48 sm:w-56" : "aspect-[4/3]"
        }`}
      >
        <span
          className="absolute left-2.5 top-2.5 z-10 rounded-md px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wide text-white"
          style={{ backgroundColor: atex ? NAVY : "#778C9A" }}
        >
          {atex ? "ATEX" : t.standard}
        </span>
        <Image
          src={p.image}
          alt={p.name}
          fill
          sizes={list ? "(min-width:640px) 224px, 160px" : "(min-width:1024px) 24vw, 45vw"}
          className="object-contain p-4 transition duration-500 group-hover:scale-[1.07]"
        />
      </div>

      <div className={list ? "flex min-w-0 flex-1 flex-col" : "flex flex-1 flex-col p-4"}>
        <span className="font-mono text-[11px] font-bold tracking-wide" style={{ color: "#9a7b00" }}>
          {p.code}
        </span>
        <h3 className="mt-0.5 text-[14px] font-semibold leading-snug text-[#071D49] line-clamp-2">{p.name}</h3>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold text-white" style={{ backgroundColor: z.color }}>
            <span className="h-1 w-1 rounded-full bg-white/90" />
            {z.label}
          </span>
          {ip ? (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-[#475569]">{ip}</span>
          ) : null}
        </div>

        {material ? (
          <span className="mt-2 text-[12px] text-[#778C9A]">{material}</span>
        ) : null}

        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[12.5px] font-semibold text-[#071D49] transition group-hover:text-[#01ACD3]">
          {t.details}
          <ArrowIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function CategoryListing({
  cat,
  products,
  locale = "tr",
}: {
  cat: Category;
  products: Product[];
  locale?: Locale;
}) {
  const t = listingText[locale];
  const sorts = SORT_IDS.map((id) => ({ id, label: t.sorts[id] }));
  const items: Indexed[] = useMemo(
    () => products.map((p, i) => ({ ...p, code: productCode(cat, i) })),
    [cat, products],
  );
  const facets = useMemo(() => buildFacets(products, locale), [products, locale]);

  const [facetId, setFacetId] = useState("all");
  const [sort, setSort] = useState<SortId>("new");
  const [view, setView] = useState<"grid" | "list">("grid");

  const visible = useMemo(() => {
    const facet = facets.find((f) => f.id === facetId) ?? facets[0];
    const out = items.filter((p) => facet.match(p));
    if (sort === "az") out.sort((a, b) => a.name.localeCompare(b.name, locale));
    else if (sort === "pop") out.sort((a, b) => Number(b.zone !== "genel") - Number(a.zone !== "genel"));
    return out;
  }, [items, facets, facetId, sort, locale]);

  return (
    <section id="urunler" className="scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[248px_1fr] lg:gap-10">
          {/* ===== SOL MENÜ ===== */}
          <aside className="lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:self-start">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#778C9A]">
              {t.categories}
            </span>
            <ul className="mt-4 flex flex-col gap-1.5">
              {facets.map((f) => {
                const active = f.id === facetId;
                const n = items.filter((p) => f.match(p)).length;
                return (
                  <li key={f.id}>
                    <button
                      type="button"
                      onClick={() => setFacetId(f.id)}
                      aria-pressed={active}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition ${
                        active
                          ? "text-white shadow-[0_12px_28px_-14px_rgba(7,29,73,0.6)]"
                          : "text-[#475569] hover:bg-slate-50"
                      }`}
                      style={active ? { backgroundColor: NAVY } : undefined}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span className="h-4 w-1 shrink-0 rounded-full" style={{ backgroundColor: active ? YELLOW : "transparent" }} />
                        <span
                          className="h-2 w-2 shrink-0 rounded-full ring-1 ring-inset ring-black/5"
                          style={{ backgroundColor: f.color ?? NAVY }}
                        />
                        <span className="truncate">{f.label}</span>
                      </span>
                      <span className={`shrink-0 text-[11px] ${active ? "text-white/70" : "text-[#94A3B8]"}`}>{n}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* boş alan dolgusu — iletişim / teklif kutusu */}
            <SidebarContact locale={locale} />
          </aside>

          {/* ===== SAĞ İÇERİK ===== */}
          <div>
            {/* araç çubuğu */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <span className="text-[15px] font-bold text-[#071D49]">
                {visible.length} <span className="font-medium text-[#778C9A]">{t.productWord}</span>
              </span>

              <div className="flex items-center gap-3">
                {/* sıralama */}
                <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
                  {sorts.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSort(s.id)}
                      aria-pressed={sort === s.id}
                      className={`rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition ${
                        sort === s.id ? "bg-[#071D49] text-white" : "text-[#64748B] hover:text-[#071D49]"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                {/* görünüm */}
                <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    aria-label={t.gridAria}
                    aria-pressed={view === "grid"}
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition ${view === "grid" ? "bg-[#071D49] text-white" : "text-[#94A3B8] hover:text-[#071D49]"}`}
                  >
                    <GridIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    aria-label={t.listAria}
                    aria-pressed={view === "list"}
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition ${view === "list" ? "bg-[#071D49] text-white" : "text-[#94A3B8] hover:text-[#071D49]"}`}
                  >
                    <ListIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* ürünler */}
            {visible.length === 0 ? (
              <p className="mt-12 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-16 text-center text-[14px] text-[#778C9A]">
                {t.empty}
              </p>
            ) : view === "grid" ? (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                  <ProductCard key={p.slug} p={p} locale={locale} />
                ))}
              </div>
            ) : (
              <div className="mt-6 flex flex-col gap-4">
                {visible.map((p) => (
                  <ProductCard key={p.slug} p={p} list locale={locale} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
