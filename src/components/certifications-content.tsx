"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { localizeHref, type Locale } from "@/i18n/config";

const NAVY = "#071D49";
const YELLOW = "#F5C518";
const CYAN = "#01ACD3";

const certText = {
  tr: {
    valid: "Geçerli",
    heroLabel: "Sertifikalar",
    heroFeatures: ["Güvenlik", "Kalite", "Global Standartlar", "Teknik Uzmanlık"],
    heroStats: [
      { v: "2022", l: "Kuruluş Yılı" },
      { v: "7", l: "Ürün Ailesi" },
      { v: "5", l: "Belge" },
    ],
    heroTitlePre: "Uluslararası ",
    heroTitleAccent: "Sertifikalar",
    heroTitlePost: " ve Kalite Standartları",
    heroDesc:
      "ATEX, IECEx ve uluslararası kalite standartlarına uygun ürünlerimizle dünyanın dört bir yanında güvenilir çözümler sunuyoruz.",
    libLabel: "Belgeler",
    libTitle: "Sahip Olduğumuz Belgeler",
    libDesc:
      "Tüm ürün ve süreçlerimiz akredite kuruluşlarca belgelendirilmiştir. Belge görsellerine tıklayarak büyütüp inceleyebilirsiniz.",
    viewDoc: "Belgeyi Görüntüle",
    docNo: "Belge No",
    issued: "Veriliş",
    validity: "Geçerlilik",
    view: "Görüntüle",
    ctaLabel: "Sertifikalar",
    ctaTitlePre: "Belgelerimizle ",
    ctaTitleAccent: "Güveninizi",
    ctaTitlePost: " Destekliyoruz",
    ctaDesc:
      "Uluslararası sertifikalarımız ve kalite standartlarımızla güvenilir, sürdürülebilir ve yüksek performanslı çözümler sunuyoruz.",
    ctaReview: "Sertifikaları İncele",
    ctaQuote: "Teklif Al",
    certs: [
      { name: "ISO 9001:2015", desc: "Kalite Yönetim Sistemi", valid: "05.03.2027" },
      { name: "ISO 14001:2015", desc: "Çevre Yönetim Sistemi", valid: "05.03.2027" },
      { name: "ISO 45001:2018", desc: "İş Sağlığı ve Güvenliği Yönetim Sistemi", valid: "05.03.2027" },
      { name: "ISO 10002:2018", desc: "Müşteri Memnuniyeti ve Şikâyetleri Yönetim Sistemi", valid: "05.03.2027" },
      { name: "Marka Tescil Belgesi", desc: "Tescilli ADANEX markası (Sınıf 09·11·17·35)", valid: "10 Yıl" },
    ],
  },
  en: {
    valid: "Valid",
    heroLabel: "Certificates",
    heroFeatures: ["Safety", "Quality", "Global Standards", "Technical Expertise"],
    heroStats: [
      { v: "2022", l: "Founded" },
      { v: "7", l: "Product Families" },
      { v: "5", l: "Documents" },
    ],
    heroTitlePre: "International ",
    heroTitleAccent: "Certificates",
    heroTitlePost: " and Quality Standards",
    heroDesc:
      "With our products compliant with ATEX, IECEx and international quality standards, we deliver reliable solutions all over the world.",
    libLabel: "Documents",
    libTitle: "Our Certifications",
    libDesc:
      "All of our products and processes are certified by accredited bodies. Click on the document images to enlarge and review them.",
    viewDoc: "View Document",
    docNo: "Document No",
    issued: "Issued",
    validity: "Valid Until",
    view: "View",
    ctaLabel: "Certificates",
    ctaTitlePre: "We Back ",
    ctaTitleAccent: "Your Trust",
    ctaTitlePost: " with Our Certifications",
    ctaDesc:
      "With our international certificates and quality standards, we deliver reliable, sustainable and high-performance solutions.",
    ctaReview: "View Certificates",
    ctaQuote: "Get a Quote",
    certs: [
      { name: "ISO 9001:2015", desc: "Quality Management System", valid: "05.03.2027" },
      { name: "ISO 14001:2015", desc: "Environmental Management System", valid: "05.03.2027" },
      { name: "ISO 45001:2018", desc: "Occupational Health and Safety Management System", valid: "05.03.2027" },
      { name: "ISO 10002:2018", desc: "Customer Satisfaction and Complaints Management System", valid: "05.03.2027" },
      { name: "Trademark Registration Certificate", desc: "Registered ADANEX trademark (Class 09·11·17·35)", valid: "10 Years" },
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* yardımcılar                                                          */
/* ------------------------------------------------------------------ */
function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"} ${className ?? ""}`}>
      {children}
    </div>
  );
}

function Label({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
      <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.28em] ${light ? "text-[#9FB3D1]" : "text-[#778C9A]"}`}>{children}</span>
    </span>
  );
}

/* ---- sertifika rozeti (logo yerine premium monogram) ---- */
function CertBadge({ id, kind, size = 64 }: { id: string; kind: "ex" | "iso" | "ce"; size?: number }) {
  if (kind === "ex") {
    return (
      <span className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} aria-hidden>
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <path d="M50 4 88 26v48L50 96 12 74V26z" fill={NAVY} />
          <path d="M50 4 88 26v48L50 96 12 74V26z" fill="none" stroke={YELLOW} strokeWidth="3" />
        </svg>
        <span className="relative font-[family-name:var(--font-montserrat)] text-[13px] font-extrabold leading-none text-white">{id === "ATEX" ? "Ex" : "IEC"}</span>
      </span>
    );
  }
  if (kind === "ce") {
    return (
      <span className="relative inline-flex items-center justify-center rounded-2xl" style={{ width: size, height: size, background: NAVY, boxShadow: `inset 0 0 0 3px ${YELLOW}` }} aria-hidden>
        <span className="font-[family-name:var(--font-montserrat)] text-[16px] font-extrabold text-white">CE</span>
      </span>
    );
  }
  return (
    <span className="relative inline-flex items-center justify-center rounded-full" style={{ width: size, height: size, background: `radial-gradient(circle at 30% 25%, #0B295F, ${NAVY})`, boxShadow: `inset 0 0 0 2px ${YELLOW}88` }} aria-hidden>
      <span className="absolute inset-1.5 rounded-full border border-dashed" style={{ borderColor: `${YELLOW}55` }} />
      <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-extrabold leading-none text-white">ISO</span>
    </span>
  );
}

type Cert = { img: string; no: string; issue: string; issuer: string };
const CERTS: Cert[] = [
  { img: "/certs/sertifika-2.webp", no: "A17013227", issue: "05.03.2026", issuer: "BELCERT · ILAS" },
  { img: "/certs/sertifika-1.webp", no: "A17013228", issue: "05.03.2026", issuer: "BELCERT · ILAS" },
  { img: "/certs/sertifika-3.webp", no: "A17013229", issue: "05.03.2026", issuer: "BELCERT · ILAS" },
  { img: "/certs/sertifika-4.webp", no: "A17013230", issue: "05.03.2026", issuer: "BELCERT · ILAS" },
  { img: "/certs/sertifika-5.webp", no: "2022 203370", issue: "15.06.2023", issuer: "Türk Patent" },
];

function CheckIcon({ className }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 13 4 4L19 7" /></svg>);
}
function DownloadIcon({ className }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" /></svg>);
}
function ArrowIcon({ className }: { className?: string }) {
  return (<svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
}

/* ================================================================== */
/* HERO                                                                */
/* ================================================================== */
function Hero({ locale }: { locale: Locale }) {
  const t = certText[locale];
  const features = t.heroFeatures;
  const stats = t.heroStats;
  // sağ taraf yüzen 3B cam kartlar — farklı derinliklerde, kalıcı perspektif eğimi
  const floats: { id: string; kind: "ex" | "iso" | "ce"; pos: string; tilt: string; delay: string; z: number; anim: string }[] = [
    { id: "ATEX", kind: "ex", pos: "left-[4%] top-[5%]", tilt: "rotateX(7deg) rotateY(16deg) rotate(-3deg) scale(0.92)", delay: "0s", z: 30, anim: "adx-anim-float-soft" },
    { id: "ISO 10002", kind: "iso", pos: "right-[2%] top-[13%]", tilt: "rotateX(7deg) rotateY(-16deg) rotate(3deg) scale(0.88)", delay: "1.4s", z: 20, anim: "adx-anim-float-soft" },
    { id: "ISO 14001", kind: "iso", pos: "left-[1%] top-[47%]", tilt: "rotateX(9deg) rotateY(14deg) rotate(2deg) scale(0.9)", delay: "0.8s", z: 25, anim: "adx-anim-float-soft" },
    { id: "ISO 45001", kind: "iso", pos: "right-[6%] bottom-[7%]", tilt: "rotateX(9deg) rotateY(-13deg) rotate(-2deg) scale(0.9)", delay: "2s", z: 22, anim: "adx-anim-float-soft" },
    { id: "ISO 9001", kind: "iso", pos: "left-1/2 top-[33%] -translate-x-1/2", tilt: "rotateX(5deg) rotateY(-4deg) scale(1.06)", delay: "0.4s", z: 40, anim: "adx-anim-float-soft" },
  ];
  const particles = [
    { l: "14%", t: "22%", s: 5, c: YELLOW, d: 0 }, { l: "80%", t: "30%", s: 4, c: CYAN, d: 1.4 },
    { l: "72%", t: "74%", s: 5, c: YELLOW, d: 1.8 },
  ];
  return (
    <section className="relative overflow-hidden bg-white pt-[calc(4.25rem+2.5rem)] pb-16 lg:pt-[calc(4.25rem+3.5rem)] lg:pb-24">
      {/* hazır hero arka plan görseli — rafineri + Ex + yörünge + blueprint dalga */}
      <Image src="/cert-hero-bg.png" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      {/* arka planı yumuşatan beyaz pus */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/80 via-white/45 to-white/20" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-white/15" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-8">
        {/* sol */}
        <div>
          <Reveal><Label>{t.heroLabel}</Label></Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-[clamp(2.3rem,5vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#071D49]">
              {t.heroTitlePre}<br />
              <span style={{ color: YELLOW }}>{t.heroTitleAccent}</span>{t.heroTitlePost}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#475569] sm:text-[17px]">
              {t.heroDesc}
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {features.map((f) => (
                <span key={f} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#071D49] shadow-[0_10px_26px_-18px_rgba(7,29,73,0.5)]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: YELLOW }}>
                    <CheckIcon className="h-3 w-3 text-[#071D49]" />
                  </span>
                  {f}
                </span>
              ))}
            </div>
          </Reveal>
          {/* alt istatistikler */}
          <Reveal delay={320}>
            <div className="mt-10 inline-flex flex-wrap items-center divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white/70 px-1.5 py-1 shadow-[0_16px_38px_-26px_rgba(7,29,73,0.45)] backdrop-blur">
              {stats.map((s) => (
                <div key={s.l} className="px-5 py-2.5 sm:px-7">
                  <div className="font-[family-name:var(--font-montserrat)] text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-none tracking-tight text-[#071D49]">
                    {s.v}
                  </div>
                  <div className="mt-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#778C9A]">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* sağ — yüzen cam kartlar kompozisyonu */}
        <Reveal delay={120} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md" style={{ perspective: "1500px" }}>
            {/* yüzen parçacıklar */}
            {particles.map((p, i) => (
              <span key={i} className={`absolute rounded-full opacity-50 ${i % 2 ? "adx-anim-float-slow" : "adx-anim-float"}`} style={{ left: p.l, top: p.t, width: p.s, height: p.s, backgroundColor: p.c, animationDelay: `${p.d}s` }} />
            ))}

            {floats.map((c) => {
              const glow = c.kind === "iso" ? `${CYAN}55` : `${YELLOW}66`;
              return (
                <div
                  key={c.id}
                  className={`${c.anim} group absolute ${c.pos} cursor-pointer hover:!z-50`}
                  style={{ zIndex: c.z, animationDelay: c.delay, perspective: "800px" }}
                >
                  {/* iç katman: kalıcı 3B eğim */}
                  <div style={{ transform: c.tilt, transformStyle: "preserve-3d" }}>
                    {/* renkli glow halesi */}
                    <span className="pointer-events-none absolute -inset-4 rounded-[44px] opacity-70 blur-2xl transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(closest-side, ${glow}, transparent 72%)` }} aria-hidden />
                    <div className="relative flex w-[152px] flex-col items-center gap-2.5 overflow-hidden rounded-[26px] border border-white/70 bg-white/35 p-4 shadow-[0_44px_80px_-26px_rgba(7,29,73,0.6),0_10px_22px_-12px_rgba(7,29,73,0.35)] ring-1 ring-inset ring-white/60 backdrop-blur-2xl transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.12]"
                      style={{ backgroundImage: "linear-gradient(150deg, rgba(255,255,255,0.6), rgba(255,255,255,0.18) 42%, rgba(220,232,255,0.22))" }}>
                      {/* üst cam parlaması */}
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-white/90 via-white/25 to-transparent" />
                      {/* köşe spekülü */}
                      <span className="pointer-events-none absolute -left-2 -top-2 h-12 w-12 rounded-full bg-white/70 blur-md" />
                      {/* kayan ışık parıltısı */}
                      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                        <span className="adx-anim-sheen absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent" style={{ animationDelay: c.delay }} />
                      </span>
                      {/* alt kenar derinlik gölgesi */}
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-[#071D49]/[0.09] to-transparent" />
                      {/* sarı alt aksan çizgisi */}
                      <span className="pointer-events-none absolute inset-x-6 bottom-[3px] h-px" style={{ background: `linear-gradient(90deg, transparent, ${YELLOW}aa, transparent)` }} />
                      <span className="relative" style={{ transform: "translateZ(26px)" }}>
                        <CertBadge id={c.id} kind={c.kind} size={56} />
                      </span>
                      <span className="relative font-[family-name:var(--font-montserrat)] text-[14px] font-bold text-[#071D49]" style={{ transform: "translateZ(16px)" }}>{c.id}</span>
                      <span className="relative inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider" style={{ color: "#1a7f4b", backgroundColor: "#1a7f4b14" }}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current" /> Geçerli
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/* SERTİFİKA KÜTÜPHANESİ                                                */
/* ================================================================== */
function Library({ locale }: { locale: Locale }) {
  const t = certText[locale];
  return (
    <section className="relative bg-slate-50/70 py-20 sm:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <Label>{t.libLabel}</Label>
          <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight tracking-[-0.025em] text-[#071D49]">
            {t.libTitle}
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#64748B]">
            {t.libDesc}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTS.map((c, i) => {
            const ct = t.certs[i];
            return (
            <Reveal key={ct.name} delay={i * 70}>
              <a
                href={c.img}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_22px_48px_-32px_rgba(7,29,73,0.4)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.035] hover:border-slate-300 hover:shadow-[0_48px_90px_-28px_rgba(7,29,73,0.55)]"
              >
                {/* sarı üst aksan */}
                <span className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" style={{ background: `linear-gradient(90deg, ${YELLOW}, ${YELLOW}00)` }} />
                {/* belge önizlemesi */}
                <div className="relative aspect-[7/5] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50">
                  <Image src={c.img} alt={ct.name} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-contain object-top p-4 transition-transform duration-500 group-hover:scale-[1.04]" />
                  {/* hover karartma + görüntüle */}
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[#071D49]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#071D49] shadow-lg">
                      <DownloadIcon className="h-3.5 w-3.5" /> {t.viewDoc}
                    </span>
                  </div>
                  {/* sheen */}
                  <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
                    <span className="absolute -left-1/3 top-0 h-full w-1/3 -translate-x-[80%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[460%] group-hover:opacity-100" />
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-[family-name:var(--font-montserrat)] text-[17px] font-bold leading-tight text-[#071D49]">{ct.name}</h3>
                      <p className="mt-1 line-clamp-2 min-h-[2.6em] text-[12.5px] leading-snug text-[#778C9A]">{ct.desc}</p>
                    </div>
                    <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1a7f4b]/10 px-2 py-1 text-[10.5px] font-bold text-[#1a7f4b]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1a7f4b]" /> {t.valid}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3.5 text-[#071D49]">
                    <div className="col-span-3 sm:col-span-1">
                      <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#94A3B8]">{t.docNo}</div>
                      <div className="mt-0.5 text-[12.5px] font-bold">{c.no}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#94A3B8]">{t.issued}</div>
                      <div className="mt-0.5 text-[12.5px] font-bold">{c.issue}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#94A3B8]">{t.validity}</div>
                      <div className="mt-0.5 text-[12.5px] font-bold">{ct.valid}</div>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#94A3B8]">{c.issuer}</span>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#071D49] transition group-hover:text-[#01ACD3]">
                      {t.view} <ArrowIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* ALT CTA                                                             */
/* ================================================================== */
function BottomCta({ locale }: { locale: Locale }) {
  const t = certText[locale];
  const quoteHref = localizeHref("/iletisim", locale);
  return (
    <section className="relative overflow-hidden py-20 sm:py-24" style={{ background: "linear-gradient(160deg, #071D49 0%, #0B295F 60%, #0E3470 100%)" }}>
      {/* sadece kareli grid */}
      <div className="pointer-events-none absolute inset-0" style={{ opacity: 0.06, backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "46px 46px" }} aria-hidden />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal><div className="flex justify-center"><Label light>{t.ctaLabel}</Label></div></Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-[family-name:var(--font-montserrat)] text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.03em]" style={{ color: "#fff" }}>
            {t.ctaTitlePre}<span style={{ color: YELLOW }}>{t.ctaTitleAccent}</span>{t.ctaTitlePost}
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-[#C7D2FE]/85">
            {t.ctaDesc}
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#belgeler" className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-8 text-[15px] font-semibold text-[#071D49] shadow-[0_16px_36px_-14px_rgba(245,197,24,0.7)] transition hover:brightness-[1.04] active:scale-[0.98]" style={{ backgroundColor: YELLOW }}>
              {t.ctaReview}
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a href={quoteHref} className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 text-[15px] font-semibold text-white transition hover:border-white/50 hover:bg-white/10 active:scale-[0.98]">
              {t.ctaQuote}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CertificationsContent({ locale = "tr" }: { locale?: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <div id="belgeler"><Library locale={locale} /></div>
      <BottomCta locale={locale} />
    </>
  );
}
