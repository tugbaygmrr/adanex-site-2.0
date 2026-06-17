import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactContent } from "@/components/contact/contact-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${site.name} ile iletişime geçin. Exproof ürünler, kablo rakoru, EMT ve spiral boru, gemi malzemeleri ve endüstriyel elektrik çözümleri için teklif ve teknik destek alın.`,
  openGraph: {
    title: `İletişim | ${site.name}`,
    description:
      "Projeleriniz için teklif ve teknik destek — Adanex mühendislik ekibiyle iletişime geçin.",
    type: "website",
  },
};

export default function IletisimPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#020817]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <ContactContent locale="tr" />
      </main>
      <SiteFooter />
    </div>
  );
}
