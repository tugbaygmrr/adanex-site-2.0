import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal/legal-page";
import { getKvkkCopy } from "@/components/legal/kvkk-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kişisel Verilerin Korunması (KVKK)",
  description: `${site.name} KVKK aydınlatma metni — 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerinizin işlenmesine ilişkin bilgilendirme.`,
};

export default function KisiselVerilerinKorunmasiPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <LegalPage copy={getKvkkCopy("tr")} />
      </main>
      <SiteFooter />
    </div>
  );
}
