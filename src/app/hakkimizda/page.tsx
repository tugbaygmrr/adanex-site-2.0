import type { Metadata } from "next";
import { AboutContent } from "@/components/about/about-content";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${site.name} — exproof ürünler, EMT boru sistemleri, kablo rakorları ve endüstriyel elektrik çözümlerinde güvenilir tedarik ve teknik destek sağlayan profesyonel çözüm ortağı.`,
};

export default function HakkimizdaPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <AboutContent locale="tr" />
        <CtaSection locale="tr" />
      </main>
      <SiteFooter />
    </div>
  );
}
