import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { EditorialCta } from "@/components/blog/editorial-cta";
import { BlogHome } from "@/components/blog/blog-home";
import { getCards } from "@/lib/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Mühendislik & Saha Notları",
  description: `${site.name} blogu: exproof ürünler, kablo rakoru, EMT ve spiral boru, gemi malzemeleri ve kablo kanallarına dair teknik rehberler, ATEX/IECEx bilgileri ve saha notları.`,
  openGraph: {
    title: `Blog — Mühendislik & Saha Notları | ${site.name}`,
    description:
      "Endüstriyel elektrik ekipmanları üzerine teknik rehberler ve saha notları.",
    type: "website",
  },
};

export default function BlogPage() {
  const cards = getCards();
  return (
    <div className="flex min-h-dvh flex-col bg-[#FBFAF6]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <BlogHome cards={cards} />
        <EditorialCta />
      </main>
      <SiteFooter />
    </div>
  );
}
