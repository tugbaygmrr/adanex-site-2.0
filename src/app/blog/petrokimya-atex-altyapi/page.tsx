import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { EditorialHero } from "@/components/blog/editorial-hero";
import { EditorialArticle } from "@/components/blog/editorial-article";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Petrokimya Tesisinde ATEX Uyumlu Altyapı",
  description:
    "Bir petrokimya tesisinin Zone 1 / Zone 2 sahalarında exproof aydınlatma, EMT boru, kablo rakoru ve spiral boru ile kurulan ATEX & IECEx uyumlu elektrik altyapısı — Adanex saha vaka incelemesi.",
  openGraph: {
    title: `Petrokimya Tesisinde ATEX Uyumlu Altyapı | ${site.name}`,
    description:
      "Zone 1 / Zone 2 sahalarda exproof elektrik altyapısı: saha notları, ürünler ve mühendislik kararları.",
    type: "article",
  },
};

export default function PetrokimyaAtexAltyapiPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#FBFAF6]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <EditorialHero />
        <EditorialArticle />
      </main>
      <SiteFooter />
    </div>
  );
}
