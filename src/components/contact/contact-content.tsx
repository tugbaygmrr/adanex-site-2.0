import Image from "next/image";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/contact/contact-form";
import type { Locale } from "@/i18n/config";

const YELLOW = "#F5C518";

const contactText = {
  tr: {
    badge: "İletişim",
    heroTitlePre: "Hadi ",
    heroTitleAccent: "konuşalım.",
    heroTitlePost: "Önce sizi dinleyelim.",
    heroDesc:
      "Projeleriniz için en doğru çözümü sunmak ve teknik ihtiyaçlarınızı değerlendirmek için buradayız.",
    formTitle: "Teklif & Proje Talebi",
    formDesc: "Formu doldurun, teknik ekibimiz en kısa sürede dönüş yapsın.",
    emailLabel: "E-posta",
    phoneLabel: "Telefon",
    whatsappLabel: "WhatsApp",
    whatsappValue: "Hemen yazın",
    addressLabel: "Adres",
    hoursLabel: "Çalışma Saatleri",
    hoursValue: `Hafta içi ${site.hours}`,
    hqEyebrow: "Merkezimiz",
    hqTitlePre: "ADANEX HQ &",
    hqTitleAccent: "Engineering Center",
    hqDesc:
      "Kocaeli'deki merkezimizde; exproof ekipman, kablo rakoru, EMT ve spiral boru sistemlerinde ürün seçiminden saha uygulamasına kadar mühendislik danışmanlığı sunuyoruz. Ekibimiz tehlikeli alan projelerinde teknik çözüm ortağınız olur.",
    directions: "Yol Tarifi Al",
    hqCity: "İzmit · Kocaeli",
    hqCenter: "Endüstriyel Elektrik Çözüm Merkezi",
    hqImageAlt: "Adanex mühendislik ve endüstriyel çözüm merkezi",
  },
  en: {
    badge: "Contact",
    heroTitlePre: "Let's ",
    heroTitleAccent: "talk.",
    heroTitlePost: "First, let us listen to you.",
    heroDesc:
      "We are here to provide the right solution for your projects and to assess your technical requirements.",
    formTitle: "Quote & Project Request",
    formDesc:
      "Fill out the form and our technical team will get back to you as soon as possible.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    whatsappLabel: "WhatsApp",
    whatsappValue: "Message us now",
    addressLabel: "Address",
    hoursLabel: "Working Hours",
    hoursValue: `Weekdays ${site.hours}`,
    hqEyebrow: "Our Headquarters",
    hqTitlePre: "ADANEX HQ &",
    hqTitleAccent: "Engineering Center",
    hqDesc:
      "At our headquarters in Kocaeli, we provide engineering consultancy from product selection to on-site application for ex-proof equipment, cable glands, EMT and spiral conduit systems. Our team is your technical solution partner in hazardous-area projects.",
    directions: "Get Directions",
    hqCity: "İzmit · Kocaeli",
    hqCenter: "Industrial Electrical Solution Center",
    hqImageAlt: "Adanex engineering and industrial solution center",
  },
} as const;

const whatsappHref = `https://wa.me/${site.phoneTel.replace(/\D/g, "")}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

/* ------------------------------------------------------------------ */
/* İkonlar                                                             */
/* ------------------------------------------------------------------ */
type IconProps = { className?: string };
function MailIcon({ className }: IconProps) {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6 8.5-6" /></svg>);
}
function PhoneIcon({ className }: IconProps) {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L7.9 9.8a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6A2 2 0 0 1 22 16.9Z" /></svg>);
}
function WhatsAppIcon({ className }: IconProps) {
  return (<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57a1.1 1.1 0 0 0-.8.37c-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88M20.52 3.45A11.82 11.82 0 0 0 12.05.07C5.5.07.16 5.4.16 11.96c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4" /></svg>);
}
function PinIcon({ className }: IconProps) {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>);
}
function ClockIcon({ className }: IconProps) {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.4 2" /></svg>);
}
function ArrowUpRight({ className }: IconProps) {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M7 17 17 7M8 7h9v9" /></svg>);
}
/* ------------------------------------------------------------------ */
/* Arka plan dekoru — blueprint grid, rafineri, hexagon, parçacıklar    */
/* ------------------------------------------------------------------ */
const PARTICLES = [
  { left: "14%", top: "62%", d: "0s", dur: "7s", s: 4 },
  { left: "26%", top: "78%", d: "1.4s", dur: "8.5s", s: 3 },
  { left: "70%", top: "58%", d: "0.7s", dur: "7.5s", s: 4 },
  { left: "82%", top: "72%", d: "2.4s", dur: "9s", s: 3 },
  { left: "47%", top: "84%", d: "3.1s", dur: "8s", s: 5 },
] as const;

function ContactDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(245,197,24,0.10),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_20%,rgba(56,110,231,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_90%_30%,rgba(56,110,231,0.12),transparent_60%)]" />

      {/* blueprint grid */}
      <div
        className="adx-anim-grid absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, #000 30%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, #000 30%, transparent 85%)",
        }}
      />

      {/* ATEX hexagon */}
      <svg className="absolute -left-10 top-24 hidden h-72 w-72 text-[#F5C518]/[0.05] lg:block" viewBox="0 0 200 200" fill="none">
        <path d="M100 8 170 50v100l-70 42-70-42V50z" stroke="currentColor" strokeWidth="2" />
        <path d="M100 40 142 64v72l-42 24-42-24V64z" stroke="currentColor" strokeWidth="2" />
        <text x="100" y="118" textAnchor="middle" fontSize="56" fontWeight="800" fill="currentColor" fontFamily="var(--font-montserrat)">Ex</text>
      </svg>

      {/* particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="adx-anim-particle absolute rounded-full"
          style={{ left: p.left, top: p.top, width: p.s, height: p.s, background: YELLOW, animationDelay: p.d, animationDuration: p.dur, boxShadow: "0 0 10px 3px rgba(245,197,24,0.55)" }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* İletişim bilgi kartı                                                */
/* ------------------------------------------------------------------ */
function InfoRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: (p: IconProps) => React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5C518]/12 text-[#F5C518] ring-1 ring-inset ring-[#F5C518]/25 transition group-hover:bg-[#F5C518] group-hover:text-[#071D49]">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C7D2FE]/55">{label}</span>
        <span className="mt-0.5 block truncate text-[15px] font-medium text-white">{value}</span>
      </span>
    </>
  );
  const cls = "group flex flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition hover:border-[#F5C518]/40 hover:bg-white/[0.06]";
  if (!href) return <div className={cls}>{inner}</div>;
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>
      {inner}
    </a>
  );
}

/* ================================================================== */
/* SECTION 1 — HERO + FORM                                             */
/* ================================================================== */
function HeroContact({ locale }: { locale: Locale }) {
  const t = contactText[locale];
  return (
    <section className="relative overflow-hidden bg-[#071D49]" aria-labelledby="contact-hero-heading">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#071D49_0%,#04122E_60%,#020817_100%)]" aria-hidden />
      <ContactDecor />

      <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24">
        {/* üst başlık */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C518]/35 bg-[#F5C518]/10 px-4 py-1.5 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.28em] text-[#F5C518]">
            {t.badge}
          </span>
          <h1 id="contact-hero-heading" className="mt-6 font-[family-name:var(--font-montserrat)] text-[clamp(2.4rem,5.6vw,4rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
            {t.heroTitlePre}<span className="text-[#F5C518]">{t.heroTitleAccent}</span>
            <br />
            {t.heroTitlePost}
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#C7D2FE]/80">
            {t.heroDesc}
          </p>
        </div>

        {/* form + iletişim */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
          {/* form kartı */}
          <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8 lg:p-10">
            <h2 className="font-[family-name:var(--font-montserrat)] text-[20px] font-bold tracking-tight text-white">
              {t.formTitle}
            </h2>
            <p className="mt-1.5 mb-7 text-[14px] text-[#C7D2FE]/65">
              {t.formDesc}
            </p>
            <ContactForm locale={locale} />
          </div>

          {/* iletişim bilgileri */}
          <div className="flex flex-col gap-3">
            <InfoRow icon={MailIcon} label={t.emailLabel} value={site.email} href={`mailto:${site.email}`} />
            <InfoRow icon={PhoneIcon} label={t.phoneLabel} value={site.phone} href={`tel:${site.phoneTel}`} />
            <InfoRow icon={WhatsAppIcon} label={t.whatsappLabel} value={t.whatsappValue} href={whatsappHref} external />
            <InfoRow icon={PinIcon} label={t.addressLabel} value={site.address} href={mapsHref} external />
            <InfoRow icon={ClockIcon} label={t.hoursLabel} value={t.hoursValue} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* SECTION 2 — MERKEZİMİZ                                              */
/* ================================================================== */
function Headquarters({ locale }: { locale: Locale }) {
  const t = contactText[locale];
  return (
    <section className="relative overflow-hidden bg-[#020817] py-20 sm:py-28" aria-labelledby="hq-heading">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "54px 54px", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000 20%, transparent 80%)" }} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl lg:grid-cols-2">
          {/* sol — metin */}
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="font-[family-name:var(--font-montserrat)] text-[12px] font-bold uppercase tracking-[0.24em] text-[#F5C518]">
              {t.hqEyebrow}
            </span>
            <h2 id="hq-heading" className="mt-4 font-[family-name:var(--font-montserrat)] text-[clamp(1.9rem,3.8vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.01em] text-white">
              {t.hqTitlePre}
              <br />
              <span className="text-[#F5C518]">{t.hqTitleAccent}</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#C7D2FE]/75">
              {t.hqDesc}
            </p>

            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex h-[52px] w-fit items-center justify-center gap-2 rounded-full bg-[#F5C518] px-7 text-[15px] font-bold text-[#071D49] shadow-[0_18px_40px_-16px_rgba(245,197,24,0.6)] transition hover:brightness-105 active:scale-[0.98]">
              {t.directions}
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[14px] text-[#C7D2FE]/80">
              <span className="flex items-start gap-3"><PinIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#F5C518]" />{site.address}</span>
              <a href={`tel:${site.phoneTel}`} className="flex items-center gap-3 transition hover:text-[#F5C518]"><PhoneIcon className="h-[18px] w-[18px] shrink-0 text-[#F5C518]" />{site.phone}</a>
            </div>
          </div>

          {/* sağ — görsel */}
          <div className="relative min-h-[300px] overflow-hidden lg:min-h-full">
            <Image src="/mission-photo-1.png" alt={t.hqImageAlt} fill unoptimized sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/70 via-transparent to-[#020817]/20" />
            <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,0.07)_50%,transparent_60%)]" />
            <div className="absolute bottom-5 left-5 rounded-2xl border border-white/15 bg-[#020817]/55 px-4 py-3 backdrop-blur-md">
              <span className="block font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5C518]">{t.hqCity}</span>
              <span className="mt-0.5 block text-[13px] text-white/85">{t.hqCenter}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactContent({ locale = "tr" }: { locale?: Locale }) {
  return (
    <div className="bg-[#020817]">
      <HeroContact locale={locale} />
      <Headquarters locale={locale} />
    </div>
  );
}
