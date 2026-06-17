import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CategoryHero } from "@/components/products/category-hero";
import { TrustBar, Advantages } from "@/components/products/category-features";
import { CategoryAbout } from "@/components/products/category-about";
import { CategoryListing } from "@/components/products/category-listing";
import { CatalogDownload } from "@/components/products/catalog-download";
import { CtaSection } from "@/components/cta-section";
import { getCategory, productsForCategory, specValue } from "@/lib/products";
import type { Locale } from "@/i18n/config";

/** Hero'daki yüzen rozetler için ürünlerden kısa öne çıkanlar türetir. */
function heroBadges(products: ReturnType<typeof productsForCategory>): string[] {
  const hasEx = products.some((p) => p.zone !== "genel");
  const ip = products.map((p) => specValue(p, "sızdırmazlık")).find(Boolean);
  const material = products.map((p) => specValue(p, "hammadde")).find(Boolean);
  return [hasEx ? "ATEX & IECEx" : "Endüstriyel", ip, material].filter(Boolean) as string[];
}

/** TR ve EN kategori sayfalarının ortak gövdesi — locale'e göre çevrilir. */
export function CategoryPageView({ category, locale }: { category: string; locale: Locale }) {
  const cat = getCategory(category, locale);
  const products = productsForCategory(category, locale);
  if (!cat || !cat.ready || products.length === 0) notFound();

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <CategoryHero
          title={cat.title}
          description={cat.short}
          intro={cat.intro}
          image={cat.image}
          heroImage={cat.heroImage}
          count={cat.count}
          badges={heroBadges(products)}
          locale={locale}
        />
        <TrustBar locale={locale} />
        <Advantages locale={locale} />
        {cat.about ? <CategoryAbout title={cat.title} about={cat.about} locale={locale} /> : null}
        <CategoryListing cat={cat} products={products} locale={locale} />
        <CatalogDownload title={cat.title} locale={locale} />
        <CtaSection locale={locale} />
      </main>
      <SiteFooter />
    </div>
  );
}
