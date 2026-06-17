import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { EditorialCta } from "@/components/blog/editorial-cta";
import { BlogHome } from "@/components/blog/blog-home";
import { getCards } from "@/lib/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Engineering & Field Notes",
  description: `${site.name} blog: technical guides on ex-proof products, cable glands, EMT and flexible conduit, marine materials and cable chains, plus ATEX/IECEx insights and field notes.`,
  openGraph: {
    title: `Blog — Engineering & Field Notes | ${site.name}`,
    description:
      "Technical guides and field notes on industrial electrical equipment.",
    type: "website",
  },
};

export default function BlogPage() {
  const cards = getCards("en");
  return (
    <div className="flex min-h-dvh flex-col bg-[#FBFAF6]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <BlogHome cards={cards} locale="en" />
        <EditorialCta locale="en" />
      </main>
      <SiteFooter />
    </div>
  );
}
