import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductHero, type Cert } from "@/components/products/product-hero";
import {
  ProductOverview,
  ProductTables,
  ApplicationAreas,
  ZoneCompatibility,
  CompatibleProducts,
} from "@/components/products/product-detail";
import { CtaSection } from "@/components/cta-section";
import {
  getCategory,
  getProduct,
  getZoneInfo,
  productCode,
  productsForCategory,
  specValue,
  zoneInfo,
} from "@/lib/products";
import type { Locale } from "@/i18n/config";

/** TR ve EN ürün detay sayfalarının ortak gövdesi — locale'e göre çevrilir. */
export function ProductPageView({
  category,
  slug,
  locale,
}: {
  category: string;
  slug: string;
  locale: Locale;
}) {
  const cat = getCategory(category, locale);
  const products = productsForCategory(category, locale);
  const product = getProduct(category, slug, locale);
  if (!cat || !product) notFound();

  const index = products.findIndex((p) => p.slug === slug);
  const code = productCode(cat, index < 0 ? 0 : index);
  const ip = specValue(product, "sızdırmazlık") ?? specValue(product, "koruma");
  const material = specValue(product, "hammadde") ?? specValue(product, "malzeme");
  const temp = specValue(product, "ısıya");
  const atex = product.zone !== "genel";
  const zone = getZoneInfo(locale)[product.zone];

  const certs: Cert[] = [
    ...(atex ? [{ label: "ATEX" }, { label: "IECEx" }] : []),
    { label: zone.label, color: zoneInfo[product.zone].color },
    ...(ip ? [{ label: ip }] : []),
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <ProductHero
          catTitle={cat.title}
          catSlug={cat.slug}
          code={code}
          name={product.name}
          summary={product.summary}
          image={product.image}
          certs={certs}
          ip={ip}
          material={material}
          temp={temp}
          atex={atex}
          locale={locale}
        />
        <ProductOverview description={product.description} specs={product.specs} locale={locale} />
        <ProductTables tables={product.tables} locale={locale} />
        <ApplicationAreas applications={product.applications} locale={locale} />
        <ZoneCompatibility zone={product.zone} locale={locale} />
        <CompatibleProducts products={products} current={product} locale={locale} />
        <CtaSection locale={locale} />
      </main>
      <SiteFooter />
    </div>
  );
}
