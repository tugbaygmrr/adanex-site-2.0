"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { getCategories } from "@/lib/products";
import { getSiteText, site, socialLinks } from "@/lib/site";
import { localeFromPathname, localizeHref, type Locale } from "@/i18n/config";

type IconProps = { className?: string };

/* ---- ikonlar ---- */
function PinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L7.9 9.8a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6A2 2 0 0 1 22 16.9Z" />
    </svg>
  );
}
function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}
function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3c2.4 2.3 3.6 5.4 3.6 9s-1.2 6.7-3.6 9c-2.4-2.3-3.6-5.4-3.6-9S9.6 5.3 12 3Z" />
    </svg>
  );
}
function ShieldCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.4 7.5 9 4.3-1.6 7.5-4.4 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  );
}
function BadgeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="9" r="5.2" />
      <path d="m9 13.5-1.6 6L12 17l4.6 2.5-1.6-6" />
      <path d="m10 9 1.4 1.4L14.2 7.6" />
    </svg>
  );
}
function CubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 3 4.5 7v9L12 21l7.5-4.5v-9L12 3Z" />
      <path d="M4.5 7 12 11.5 19.5 7M12 11.5V21" />
    </svg>
  );
}
function TruckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}
function HeadsetIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <path d="M4 13.5h2.2v5H5a1 1 0 0 1-1-1zM20 13.5h-2.2v5H19a1 1 0 0 0 1-1z" />
      <path d="M20 18.5v.5a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}
function SendIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function SocialIcon({ id, className }: { id: string; className?: string }) {
  const c = { className: className ?? "h-[18px] w-[18px]", "aria-hidden": true as const };
  switch (id) {
    case "linkedin":
      return <svg viewBox="0 0 24 24" fill="currentColor" {...c}><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>;
    case "youtube":
      return <svg viewBox="0 0 24 24" fill="currentColor" {...c}><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" /></svg>;
    case "instagram":
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...c}><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
    case "facebook":
      return <svg viewBox="0 0 24 24" fill="currentColor" {...c}><path d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.02 24 18.06 24 12.07z" /></svg>;
    default:
      return null;
  }
}

/* ---- veri (locale-aware) ---- */
const footerText = {
  tr: {
    products: "Ürünler",
    company: "Kurumsal",
    contact: "İletişim",
    allProducts: "Tüm Ürünler",
    about: "Hakkımızda",
    certificates: "Sertifikalarımız",
    blog: "Blog",
    newsletterTitle: "Bültenimize Katılın",
    newsletterDesc:
      "Yeniliklerden ve duyurulardan haberdar olmak için bültenimize abone olun.",
    emailPlaceholder: "E-posta adresiniz",
    subscribe: "Abone ol",
    rights: "© 2026 Adanex. Tüm hakları saklıdır.",
    privacy: "Gizlilik Politikası",
    kvkk: "KVKK",
    cookies: "Çerez Politikası",
    credit: "Web Design & Development by",
    trust: [
      "ATEX & IECEx Sertifikalı Ürünler",
      "Yüksek Kalite",
      "Hızlı Teslimat",
      "7/24 Teknik Destek",
      "Geniş Ürün Yelpazesi",
    ],
  },
  en: {
    products: "Products",
    company: "Company",
    contact: "Contact",
    allProducts: "All Products",
    about: "About Us",
    certificates: "Our Certificates",
    blog: "Blog",
    newsletterTitle: "Join Our Newsletter",
    newsletterDesc:
      "Subscribe to our newsletter to stay up to date with news and announcements.",
    emailPlaceholder: "Your email address",
    subscribe: "Subscribe",
    rights: "© 2026 Adanex. All rights reserved.",
    privacy: "Privacy Policy",
    kvkk: "Data Protection",
    cookies: "Cookie Policy",
    credit: "Web Design & Development by",
    trust: [
      "ATEX & IECEx Certified Products",
      "High Quality",
      "Fast Delivery",
      "24/7 Technical Support",
      "Wide Product Range",
    ],
  },
} as const;

const trustIcons = [ShieldCheckIcon, BadgeIcon, TruckIcon, HeadsetIcon, CubeIcon] as const;

const certs = ["ATEX", "IECEx", "CE", "TSE"] as const;

function buildColumns(locale: Locale) {
  const t = footerText[locale];
  const lx = (href: string) => localizeHref(href, locale);
  return {
    colProducts: {
      title: t.products,
      links: [
        ...getCategories(locale).map((c) => ({
          label: c.title,
          href: c.ready ? lx(`/urunler/${c.slug}`) : c.externalHref,
        })),
        { label: t.allProducts, href: lx("/urunler") },
      ],
    },
    colCompany: {
      title: t.company,
      links: [
        { label: t.about, href: lx("/hakkimizda") },
        { label: t.certificates, href: lx("/sertifikalar") },
        { label: t.blog, href: lx("/blog") },
        { label: t.contact, href: lx("/iletisim") },
      ],
    },
  };
}

/** Zarif sarı dalga deseni (alt). */
function FooterWaves() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-44 w-full"
      viewBox="0 0 1440 200"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d="M0 140 C 360 95, 720 175, 1080 125 S 1440 110, 1440 140 V200 H0 Z" fill="#FFC600" fillOpacity="0.04" />
      <path d="M0 128 C 300 84, 600 168, 900 122 S 1300 80, 1440 126" stroke="#FFC600" strokeOpacity="0.18" strokeWidth="2" />
      <path d="M0 150 C 320 112, 680 192, 1040 142 S 1380 122, 1440 150" stroke="#FFC600" strokeOpacity="0.11" strokeWidth="2" />
      <path d="M0 172 C 280 144, 760 202, 1120 162 S 1440 150, 1440 172" stroke="#FFC600" strokeOpacity="0.06" strokeWidth="1.5" />
    </svg>
  );
}

function LinkColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <span className="block font-[family-name:var(--font-montserrat)] text-[12px] font-bold uppercase tracking-[0.22em] text-white">
        {title}
      </span>
      <ul className="mt-5 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="group flex items-center gap-2.5 text-[14px] text-[#C7D2FE]/80 transition-colors hover:text-[#FFC600]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFC600]/55 transition group-hover:bg-[#FFC600]" />
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const t = footerText[locale];
  const st = getSiteText(locale);
  const lx = (href: string) => localizeHref(href, locale);
  const { colProducts, colCompany } = buildColumns(locale);

  return (
    <footer className="relative overflow-hidden bg-[#061B45] text-white">
      {/* arka plan dekoru */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_85%_0%,rgba(255,198,0,0.06),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: "linear-gradient(to top, #000, transparent 60%)",
            WebkitMaskImage: "linear-gradient(to top, #000, transparent 60%)",
          }}
        />
        {/* sarı dalga deseni (alt) */}
        <FooterWaves />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        {/* ---- 5 kolon ---- */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-6">
          {/* col1 — marka */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-3">
            <Image
              src="/adanex-logo.png"
              alt={site.name}
              width={360}
              height={126}
              className="h-9 w-auto [filter:brightness(0)_invert(1)]"
            />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#C7D2FE]/75">
              {st.footerAbout}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#C7D2FE] transition hover:border-[#FFC600] hover:bg-[#FFC600] hover:text-[#061B45]"
                >
                  <SocialIcon id={s.id} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <LinkColumn title={colProducts.title} links={colProducts.links} />
          </div>
          <div className="lg:col-span-3">
            <LinkColumn title={colCompany.title} links={colCompany.links} />
          </div>

          {/* col5 — iletişim + bülten */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-3">
            <span className="block font-[family-name:var(--font-montserrat)] text-[12px] font-bold uppercase tracking-[0.22em] text-white">
              {t.contact}
            </span>
            <ul className="mt-5 flex flex-col gap-3.5 text-[14px] text-[#C7D2FE]/85">
              <li className="flex gap-3">
                <PinIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#FFC600]" />
                <span>{site.address}</span>
              </li>
              <li>
                <a href={`tel:${site.phoneTel}`} className="flex items-center gap-3 transition-colors hover:text-[#FFC600]">
                  <PhoneIcon className="h-[18px] w-[18px] shrink-0 text-[#FFC600]" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-[#FFC600]">
                  <MailIcon className="h-[18px] w-[18px] shrink-0 text-[#FFC600]" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={lx("/")} className="flex items-center gap-3 transition-colors hover:text-[#FFC600]">
                  <GlobeIcon className="h-[18px] w-[18px] shrink-0 text-[#FFC600]" />
                  www.adanex.com.tr
                </a>
              </li>
            </ul>

            {/* bülten */}
            <div className="mt-7">
              <p className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold text-white">
                {t.newsletterTitle}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#C7D2FE]/70">
                {t.newsletterDesc}
              </p>
              <form
                className="mt-3.5 flex items-center gap-2 rounded-full border border-white/12 bg-[#04142F]/60 p-1.5 pl-4 focus-within:border-[#FFC600]/50"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  required
                  placeholder={t.emailPlaceholder}
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder:text-[#C7D2FE]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={t.subscribe}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFC600] text-[#061B45] transition hover:brightness-110 active:scale-95"
                >
                  <SendIcon className="h-[18px] w-[18px]" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ---- trust bar ---- */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.02] sm:grid-cols-3 lg:grid-cols-5">
          {t.trust.map((label, i) => {
            const Icon = trustIcons[i]!;
            return (
            <div key={label} className="flex items-center gap-3 px-5 py-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFC600]/12 text-[#FFC600] ring-1 ring-inset ring-[#FFC600]/25">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[13px] font-medium leading-tight text-[#C7D2FE]">{label}</span>
            </div>
            );
          })}
        </div>
      </div>

      {/* ---- alt şerit ---- */}
      <div className="relative mt-12 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
          <p className="text-[13px] text-[#C7D2FE]/60">
            {t.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[#C7D2FE]/60">
            <a href={lx("/gizlilik-politikasi")} className="transition-colors hover:text-[#FFC600]">{t.privacy}</a>
            <a href={lx("/kisisel-verilerin-korunmasi")} className="transition-colors hover:text-[#FFC600]">{t.kvkk}</a>
            <a href={lx("/gizlilik-politikasi") + "#cerezler"} className="transition-colors hover:text-[#FFC600]">{t.cookies}</a>
          </div>
          <div className="flex items-center gap-2">
            {certs.map((c) => (
              <span
                key={c}
                className="rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-[#C7D2FE]/80"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* tasarloji kredisi */}
      <div className="relative border-t border-white/[0.06] bg-[#04142F]">
        <p className="mx-auto max-w-7xl px-4 py-3.5 text-center text-[12px] text-[#C7D2FE]/55 sm:px-6 lg:px-8">
          Web Design &amp; Development by{" "}
          <a
            href="https://tasarloji.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold tracking-wide text-white/85 transition-colors hover:text-[#FFC600]"
          >
            tasarloji
          </a>
        </p>
      </div>
    </footer>
  );
}
