import type { Metadata } from "next";
import { CertificationsContent } from "@/components/certifications-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Certificates and Quality Standards",
  description: `${site.name} — industrial electrical solutions compliant with international quality standards, with ATEX, IECEx, ISO 9001, ISO 14001, ISO 45001 and CE certificates.`,
};

export default function CertificatesPageEn() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <CertificationsContent locale="en" />
      </main>
      <SiteFooter />
    </div>
  );
}
