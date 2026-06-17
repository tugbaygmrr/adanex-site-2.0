import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { EditorialHero } from "@/components/blog/editorial-hero";
import { EditorialArticle } from "@/components/blog/editorial-article";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ATEX-Compliant Infrastructure at a Petrochemical Facility",
  description:
    "The ATEX & IECEx-compliant electrical infrastructure built with ex-proof lighting, EMT conduit, cable glands and flexible conduit in the Zone 1 / Zone 2 areas of a petrochemical facility — an Adanex field case study.",
  openGraph: {
    title: `ATEX-Compliant Infrastructure at a Petrochemical Facility | ${site.name}`,
    description:
      "Ex-proof electrical infrastructure in Zone 1 / Zone 2 areas: field notes, products and engineering decisions.",
    type: "article",
  },
};

export default function PetrokimyaAtexAltyapiPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#FBFAF6]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <EditorialHero locale="en" />
        <EditorialArticle locale="en" />
      </main>
      <SiteFooter />
    </div>
  );
}
