import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal/legal-page";
import { getKvkkCopy } from "@/components/legal/kvkk-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Protection of Personal Data",
  description: `${site.name} personal data protection notice — information on the processing of your personal data under Law No. 6698 on the Protection of Personal Data.`,
};

export default function PersonalDataProtectionPageEn() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <LegalPage copy={getKvkkCopy("en")} />
      </main>
      <SiteFooter />
    </div>
  );
}
