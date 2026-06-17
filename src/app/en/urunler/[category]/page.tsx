import type { Metadata } from "next";
import { CategoryPageView } from "@/components/products/category-page-view";
import { categories, getCategory } from "@/lib/products";
import { site } from "@/lib/site";

type Params = { category: string };

export function generateStaticParams() {
  return categories.filter((c) => c.ready).map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category, "en");
  if (!cat) return { title: "Products" };
  return {
    title: cat.title,
    description: `${cat.title} — ${cat.short} ${site.name} product catalog.`,
  };
}

export default async function CategoryPageEn({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  return <CategoryPageView category={category} locale="en" />;
}
