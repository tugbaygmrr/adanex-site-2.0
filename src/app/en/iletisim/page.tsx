import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactContent } from "@/components/contact/contact-content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}. Request a quote and technical support for ex-proof products, cable glands, EMT and spiral conduits, marine materials and industrial electrical solutions.`,
  openGraph: {
    title: `Contact | ${site.name}`,
    description:
      "Quotes and technical support for your projects — get in touch with the Adanex engineering team.",
    type: "website",
  },
};

export default function ContactPageEn() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#020817]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <ContactContent locale="en" />
      </main>
      <SiteFooter />
    </div>
  );
}
