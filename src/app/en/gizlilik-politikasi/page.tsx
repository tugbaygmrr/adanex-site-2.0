import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LegalPage } from "@/components/legal/legal-page";
import { getPrivacyCopy } from "@/components/legal/privacy-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${site.name} privacy policy — information on how we collect, use and protect your personal data.`,
};

export default function PrivacyPolicyPageEn() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <LegalPage copy={getPrivacyCopy("en")} />
      </main>
      <SiteFooter />
    </div>
  );
}
