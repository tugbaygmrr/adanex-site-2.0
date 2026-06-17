import type { Metadata } from "next";
import { ProductPageView } from "@/components/products/product-page-view";
import { categories, getProduct, productsForCategory } from "@/lib/products";

type Params = { category: string; slug: string };

export function generateStaticParams() {
  const params: Params[] = [];
  for (const cat of categories.filter((c) => c.ready)) {
    for (const p of productsForCategory(cat.slug)) {
      params.push({ category: cat.slug, slug: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const product = getProduct(category, slug, "en");
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.summary };
}

export default async function ProductDetailPageEn({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  return <ProductPageView category={category} slug={slug} locale="en" />;
}
