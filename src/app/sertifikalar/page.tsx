import type { Metadata } from "next";
import { CertificationsContent } from "@/components/certifications-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sertifikalar ve Kalite Standartları",
  description: `${site.name} — ATEX, IECEx, ISO 9001, ISO 14001, ISO 45001 ve CE sertifikaları ile uluslararası kalite standartlarına uygun endüstriyel elektrik çözümleri.`,
};

export default function SertifikalarPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <CertificationsContent locale="tr" />
      </main>
      <SiteFooter />
    </div>
  );
}
