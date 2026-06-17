import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCategories } from "@/lib/products";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#FFC600";

const overviewText = {
  tr: {
    eyebrow: "Ürün Gruplarımız",
    title: "Endüstriyel Elektrik Ürünleri",
    intro:
      "Exproof ekipmanlardan kablo rakorlarına, EMT ve spiral borulardan hareketli kablo kanallarına kadar geniş ürün ailemizi keşfedin.",
    products: "Ürün",
    explore: "İncele",
    breadcrumbHome: "Anasayfa",
    breadcrumbProducts: "Ürünler",
  },
  en: {
    eyebrow: "Our Product Groups",
    title: "Industrial Electrical Products",
    intro:
      "Explore our wide product family — from ex-proof equipment and cable glands to EMT and flexible conduit and cable drag chains.",
    products: "Products",
    explore: "Explore",
    breadcrumbHome: "Home",
    breadcrumbProducts: "Products",
  },
} as const;

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Ürünler genel bakış — 7 kategoriyi listeler. /urunler ve /en/urunler aynı bileşeni kullanır. */
export function ProductsOverview({ locale }: { locale: Locale }) {
  const t = overviewText[locale];
  const categories = getCategories(locale);

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col pt-[calc(env(safe-area-inset-top)+3.75rem)] sm:pt-[calc(env(safe-area-inset-top)+4.25rem)]">
        {/* başlık */}
        <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
              backgroundSize: "46px 46px",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <nav className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#778C9A]" aria-label="breadcrumb">
              <Link href={localizeHref("/", locale)} className="transition hover:text-[#0F172A]">{t.breadcrumbHome}</Link>
              <span aria-hidden>/</span>
              <span className="font-semibold text-[#0F172A]">{t.breadcrumbProducts}</span>
            </nav>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-9" style={{ backgroundColor: YELLOW }} />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#01ACD3]">
                {t.eyebrow}
              </span>
            </div>
            <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-montserrat)] text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#1f2c39]">
              {t.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#5c6c7d] sm:text-base">
              {t.intro}
            </p>
          </div>
        </section>

        {/* kategori kartları */}
        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={c.ready ? localizeHref(`/urunler/${c.slug}`, locale) : c.externalHref}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_18px_44px_-30px_rgba(15,23,42,0.4)] transition hover:-translate-y-1 hover:border-[#FFC600]/70 hover:shadow-[0_28px_60px_-28px_rgba(15,23,42,0.35)]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
                  <Image
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                    className="object-contain p-7 transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[#0F172A]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    {c.count}+ {t.products}
                  </span>
                </div>
                <div className="flex flex-1 flex-col border-t border-slate-100 p-6">
                  <h2 className="font-[family-name:var(--font-montserrat)] text-[18px] font-bold leading-snug text-[#1f2c39]">
                    {c.title}
                  </h2>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#6b7a89]">
                    {c.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#01ACD3] transition group-hover:gap-2.5">
                    {t.explore}
                    <ArrowIcon className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
