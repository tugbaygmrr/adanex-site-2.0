import type { Metadata } from "next";
import { AboutContent } from "@/components/about/about-content";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} — a professional solution partner providing reliable supply and technical support in ex-proof products, EMT conduit systems, cable glands and industrial electrical solutions.`,
};

export default function AboutPageEn() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <AboutContent locale="en" />
        <CtaSection locale="en" />
      </main>
      <SiteFooter />
    </div>
  );
}
