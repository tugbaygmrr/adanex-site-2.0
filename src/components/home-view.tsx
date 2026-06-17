import { HeroSection } from "@/components/hero-section";
import { HeroShell } from "@/components/hero-shell";
import { AboutCompanySection } from "@/components/about-company-section";
import { ProductCoverflowSection } from "@/components/product-coverflow-section";
import { ExplosiveEnvSection } from "@/components/explosive-env-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FeaturedScrollSection } from "@/components/featured-scroll-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";
import type { Locale } from "@/i18n/config";

/** Ana sayfa gövdesi — TR ve EN rotaları aynı bileşeni farklı `locale` ile kullanır. */
export function HomeView({ locale }: { locale: Locale }) {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <HeroShell>
          <HeroSection locale={locale} />
        </HeroShell>

        <AboutCompanySection locale={locale} />

        <ProductCoverflowSection locale={locale} />

        <ExplosiveEnvSection locale={locale} />

        <FeaturedScrollSection locale={locale} />

        <TestimonialsSection locale={locale} />

        <FaqSection locale={locale} />

        <CtaSection locale={locale} />

        <SiteFooter />
      </main>
    </div>
  );
}
