"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { localizeHref, type Locale } from "@/i18n/config";

const YELLOW = "#FFC600";

type IconProps = { className?: string };

/* ------------------------------------------------------------------ */
/* yardımcılar                                                         */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

function Label({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
      <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.28em] ${light ? "text-[#FFD24A]" : "text-[#778C9A]"}`}>
        {children}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ikonlar                                                             */
/* ------------------------------------------------------------------ */

function Check({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="m5 12.5 4.2 4.2L19 7" /></svg>;
}
function Arrow({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}
function ShieldCheck({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.4 7.5 9 4.3-1.6 7.5-4.4 7.5-9V6L12 3Z" /><path d="m9 12 2 2 4-4.5" /></svg>;
}
function Headset({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><path d="M4 13.5h2.2v5H5a1 1 0 0 1-1-1zM20 13.5h-2.2v5H19a1 1 0 0 0 1-1z" /><path d="M20 18.5v.5a3 3 0 0 1-3 3h-3" /></svg>;
}
function Truck({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>;
}
function Bolt({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d="M13 2 4.5 13.2h5.3L9 22l8.5-11.2h-5.3L13 2Z" /></svg>;
}
function Globe({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3.5 12h17M12 3c2.4 2.3 3.6 5.4 3.6 9s-1.2 6.7-3.6 9c-2.4-2.3-3.6-5.4-3.6-9S9.6 5.3 12 3Z" /></svg>;
}
function Conduit({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><rect x="3" y="9" width="18" height="6" rx="2" /><path d="M7 9v6M11 9v6M15 9v6M19 9v6" /></svg>;
}
function Factory({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M3 21V10l6 4V10l6 4V7l6 3v11H3Z" /><path d="M7 21v-4M12 21v-4M17 21v-4" /></svg>;
}
function Cube({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M12 3 4.5 7v9L12 21l7.5-4.5v-9L12 3Z" /><path d="M4.5 7 12 11.5 19.5 7M12 11.5V21" /></svg>;
}
function Box({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9.5h16M9.5 4v5.5" /></svg>;
}
function Gland({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><circle cx="12" cy="12" r="3.4" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg>;
}
function Spiral({ className }: IconProps) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d="M4 8c2-2 5-2 7 0s4 2 6 0M4 12c2-2 5-2 7 0s4 2 6 0M4 16c2-2 5-2 7 0s4 2 6 0" /></svg>;
}

/* küçük dekor: ATEX altıgen */
function Hexagon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M100 8 170 50v100l-70 42-70-42V50z" />
      <path d="M100 40 142 64v72l-42 24-42-24V64z" />
      <text x="100" y="118" textAnchor="middle" fontSize="56" fontWeight="800" fill="currentColor" fontFamily="Montserrat, sans-serif">Ex</text>
    </svg>
  );
}

function Pill({ icon: Icon, label }: { icon: (p: IconProps) => ReactNode; label: string }) {
  return (
    <div className="group flex items-center gap-2 rounded-[24px] border border-[#FFC600]/45 bg-white px-3.5 py-2 shadow-[0_16px_36px_-18px_rgba(7,29,73,0.35)] transition duration-300 hover:scale-[1.06] hover:border-[#FFC600] hover:shadow-[0_22px_46px_-18px_rgba(255,198,0,0.5)]">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#071D49] text-[#FFC600]">
        <Icon className="h-4 w-4" />
      </span>
      <span className="whitespace-nowrap text-[12.5px] font-semibold text-[#071D49]">{label}</span>
    </div>
  );
}

// Cam (frosted glass) yazı — translucent dolgu + ışıklı kenar + üst parlama.
const GLASS_TEXT_STYLE = {
  color: "transparent",
  WebkitTextStroke: "1.5px rgba(255,255,255,0.5)",
  backgroundImage:
    "linear-gradient(155deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 40%, rgba(255,255,255,0.03) 62%, rgba(255,198,0,0.22) 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  filter:
    "drop-shadow(0 1px 0 rgba(255,255,255,0.25)) drop-shadow(0 18px 30px rgba(0,0,0,0.45))",
} as const;

function Giant3DWord({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      aria-hidden
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${(-py * 18).toFixed(2)}deg) rotateY(${(px * 26).toFixed(2)}deg) scale(1.04)`;
      }}
      onMouseLeave={() => {
        const el = ref.current;
        if (el) el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
      }}
      className="block w-fit select-none font-[family-name:var(--font-montserrat)] text-[clamp(3rem,10vw,7.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight transition-transform duration-200 ease-out [transform:perspective(800px)] [will-change:transform]"
      style={GLASS_TEXT_STYLE}
    >
      {children}
    </span>
  );
}

const gridStyle = {
  backgroundImage:
    "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
  backgroundSize: "46px 46px",
};

/* ------------------------------------------------------------------ */
/* veri                                                                */
/* ------------------------------------------------------------------ */

/* icon dizileri locale-bağımsız; etiketler aşağıdaki sözlükten gelir. */
const whoProductIcons = [Bolt, Box, Gland, Conduit, Spiral] as const;
const whoProductPos = ["-left-5 top-8", "-right-4 top-2", "-left-8 top-[44%]", "-right-7 top-[64%]", "-bottom-2 left-[30%]"] as const;
const whoStatIcons = [Cube, Factory, ShieldCheck, Headset] as const;
const pillarWords = ["MISSION", "VISION", "VALUES", "GOALS"] as const;
const pillarNumbers = ["01", "02", "03", "04"] as const;
const orbitOuterIcons = [ShieldCheck, Bolt, Conduit, Globe] as const;
const orbitInnerIcons = [Truck, Headset, Factory, Check] as const;

const aboutText = {
  tr: {
    heroLabel: "Hakkımızda",
    heroTitlePre: "Güvenli Çözümler, ",
    heroTitleAccent: "Güçlü Yarınlar.",
    heroDesc:
      "Adanex, exproof elektrik ekipmanları, EMT sistemleri, kablo rakorları ve endüstriyel bağlantı çözümleri alanında güvenilir tedarik ve teknik destek sağlayan profesyonel çözüm ortağıdır.",
    heroCtaAbout: "Hakkımızda",
    heroCtaContact: "İletişime Geç",
    refineryAlt: "Petrokimya rafineri tesisi günbatımında",
    certsLabel: "Sertifikalar",
    whoLabel: "Biz Kimiz?",
    whoTitlePre: "Endüstriyel Elektrik Çözümlerinde ",
    whoTitleAccent: "Uzman Ortağınız",
    whoDesc:
      "Adanex olarak exproof ürünlerden EMT sistemlerine kadar geniş ürün portföyümüzle petrol & gaz, petrokimya, enerji, madencilik ve endüstriyel tesis projelerine güvenilir çözümler sunuyoruz.",
    whoFeatures: [
      "ATEX & IECEx Sertifikalı Ürünler",
      "Uluslararası Kalite Standartları",
      "Hızlı Tedarik ve Lojistik",
      "Teknik Danışmanlık Desteği",
    ],
    whoMore: "Daha Fazla Bilgi",
    whoImageAlt: "Endüstriyel boru ve kablo kanalı sistemleri tesisi",
    whoProductLabels: [
      "Exproof Aydınlatma",
      "Exproof Kutu ve Pano",
      "Kablo Rakorları",
      "EMT Boru Sistemleri",
      "Spiral Boru Sistemleri",
    ],
    whoStats: [
      { v: "7", l: "Ürün Grubu" },
      { v: "2022", l: "Kuruluş Yılı" },
      { v: "ATEX", l: "Uyumlu Ürünler" },
      { v: "7/24", l: "Teknik Destek" },
    ],
    identityLabel: "Kurumsal Kimliğimiz",
    pillars: [
      { title: "Misyonumuz", text: "Endüstriyel ortamlarda güvenliği artıran, uluslararası standartlara uygun elektrik çözümleri sunarak müşterilerimize sürdürülebilir değer katmak.", list: null as readonly string[] | null },
      { title: "Vizyonumuz", text: "Global ölçekte tercih edilen, yenilikçi ve güvenilir endüstriyel elektrik çözüm ortağı olmak.", list: null as readonly string[] | null },
      { title: "Değerlerimiz", text: null as string | null, list: ["Güvenilirlik", "Kalite", "Sürdürülebilirlik", "Müşteri Odaklılık", "Yenilikçilik"] as readonly string[] | null },
      { title: "Hedeflerimiz", text: "Teknolojiye yatırım yaparak, ürün çeşitliliğimizi artırmak ve uluslararası pazarlardaki büyümemizi sürdürmek.", list: null as readonly string[] | null },
    ],
    whyLabel: "Neden Adanex",
    whyTitle: "Projeleriniz İçin Güvenilir Çözüm Ortağı",
    whyDesc:
      "ATEX sertifikalı ürünler, teknik uzmanlık ve güçlü tedarik altyapımızla endüstriyel projelerinize değer katıyoruz.",
    orbitOuter: ["ATEX Sertifikalı", "Exproof Çözümler", "EMT Sistemleri", "Yurt Dışı Tedarik"],
    orbitInner: ["Hızlı Teslimat", "Teknik Destek", "Endüstriyel Tesisler", "IECEx Uyumlu"],
    medallionYear: "Kuruluş Yılı",
    medallionSub: "Endüstriyel Elektrik Çözümlerinde Güvenilir Partner",
  },
  en: {
    heroLabel: "About Us",
    heroTitlePre: "Safe Solutions, ",
    heroTitleAccent: "Stronger Tomorrows.",
    heroDesc:
      "Adanex is a professional solution partner providing reliable supply and technical support in ex-proof electrical equipment, EMT systems, cable glands and industrial connection solutions.",
    heroCtaAbout: "About Us",
    heroCtaContact: "Get in Touch",
    refineryAlt: "Petrochemical refinery plant at sunset",
    certsLabel: "Certificates",
    whoLabel: "Who We Are",
    whoTitlePre: "Your Expert Partner in ",
    whoTitleAccent: "Industrial Electrical Solutions",
    whoDesc:
      "At Adanex, with our broad product portfolio ranging from ex-proof products to EMT systems, we deliver reliable solutions for oil & gas, petrochemical, energy, mining and industrial plant projects.",
    whoFeatures: [
      "ATEX & IECEx Certified Products",
      "International Quality Standards",
      "Fast Supply and Logistics",
      "Technical Consultancy Support",
    ],
    whoMore: "Learn More",
    whoImageAlt: "Industrial conduit and cable tray systems plant",
    whoProductLabels: [
      "Ex-proof Lighting",
      "Ex-proof Boxes and Panels",
      "Cable Glands",
      "EMT Conduit Systems",
      "Spiral Conduit Systems",
    ],
    whoStats: [
      { v: "7", l: "Product Groups" },
      { v: "2022", l: "Founded" },
      { v: "ATEX", l: "Compliant Products" },
      { v: "24/7", l: "Technical Support" },
    ],
    identityLabel: "Our Corporate Identity",
    pillars: [
      { title: "Our Mission", text: "To add sustainable value for our customers by providing electrical solutions that enhance safety in industrial environments and comply with international standards.", list: null as readonly string[] | null },
      { title: "Our Vision", text: "To be a globally preferred, innovative and reliable industrial electrical solution partner.", list: null as readonly string[] | null },
      { title: "Our Values", text: null as string | null, list: ["Reliability", "Quality", "Sustainability", "Customer Focus", "Innovation"] as readonly string[] | null },
      { title: "Our Goals", text: "To expand our product range by investing in technology and to sustain our growth in international markets.", list: null as readonly string[] | null },
    ],
    whyLabel: "Why Adanex",
    whyTitle: "A Reliable Solution Partner for Your Projects",
    whyDesc:
      "With ATEX-certified products, technical expertise and our strong supply infrastructure, we add value to your industrial projects.",
    orbitOuter: ["ATEX Certified", "Ex-proof Solutions", "EMT Systems", "International Supply"],
    orbitInner: ["Fast Delivery", "Technical Support", "Industrial Facilities", "IECEx Compliant"],
    medallionYear: "Founded",
    medallionSub: "A Reliable Partner in Industrial Electrical Solutions",
  },
} as const;

/* ------------------------------------------------------------------ */
/* sayfa                                                               */
/* ------------------------------------------------------------------ */

/** Elle döndürülebilir 3D çarkıfelek — sürükle (momentum), boştayken yavaş döner. */
function OrbitWheel({ locale }: { locale: Locale }) {
  const t = aboutText[locale];
  const orbitOuter = orbitOuterIcons.map((icon, i) => ({ icon, label: t.orbitOuter[i] }));
  const orbitInner = orbitInnerIcons.map((icon, i) => ({ icon, label: t.orbitInner[i] }));
  const stageRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const outerPills = useRef<(HTMLDivElement | null)[]>([]);
  const innerPills = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!stage || !outer || !inner) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let angle = 0;
    let vel = 0;
    const idle = reduce ? 0 : 0.08;
    let dragging = false;
    let lastA = 0;
    let raf = 0;

    const angleAt = (x: number, y: number) => {
      const r = stage.getBoundingClientRect();
      return (Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) * 180) / Math.PI;
    };
    const apply = () => {
      outer.style.transform = `rotate(${angle}deg)`;
      inner.style.transform = `rotate(${-angle * 1.3}deg)`;
      for (const el of outerPills.current) if (el) el.style.transform = `rotate(${-angle}deg)`;
      for (const el of innerPills.current) if (el) el.style.transform = `rotate(${angle * 1.3}deg)`;
    };
    const tick = () => {
      if (!dragging) {
        angle += vel + idle;
        vel *= 0.94;
      }
      apply();
      raf = requestAnimationFrame(tick);
    };
    apply();
    raf = requestAnimationFrame(tick);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      vel = 0;
      lastA = angleAt(e.clientX, e.clientY);
      stage.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const a = angleAt(e.clientX, e.clientY);
      let d = a - lastA;
      if (d > 180) d -= 360;
      else if (d < -180) d += 360;
      angle += d;
      vel = d;
      lastA = a;
      apply();
    };
    const onUp = () => {
      dragging = false;
    };

    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="relative flex justify-center" style={{ perspective: "1300px" }}>
      <div
        ref={stageRef}
        className="relative aspect-square w-[min(94vw,660px)] cursor-grab touch-none select-none active:cursor-grabbing"
        style={{ transform: "rotateX(15deg)", transformStyle: "preserve-3d" }}
      >
        <div className="pointer-events-none absolute inset-[4%] rounded-full border border-dashed border-[#071D49]/12" />
        <div className="pointer-events-none absolute inset-[29%] rounded-full border border-dashed border-[#FFC600]/30" />

        <div ref={outerRef} className="absolute inset-0" style={{ willChange: "transform" }}>
          {orbitOuter.map((p, i) => (
            <div key={p.label} className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%, -50%) rotate(${i * 90}deg) translateY(calc(clamp(165px, 35vw, 300px) * -1)) rotate(${-(i * 90)}deg)` }}>
              <div ref={(el) => { outerPills.current[i] = el; }} style={{ willChange: "transform" }}>
                <Pill icon={p.icon} label={p.label} />
              </div>
            </div>
          ))}
        </div>
        <div ref={innerRef} className="absolute inset-0" style={{ willChange: "transform" }}>
          {orbitInner.map((p, i) => (
            <div key={p.label} className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%, -50%) rotate(${i * 90 + 45}deg) translateY(calc(clamp(100px, 22vw, 188px) * -1)) rotate(${-(i * 90 + 45)}deg)` }}>
              <div ref={(el) => { innerPills.current[i] = el; }} style={{ willChange: "transform" }}>
                <Pill icon={p.icon} label={p.label} />
              </div>
            </div>
          ))}
        </div>

        {/* merkez madalyon (öne çıkar) */}
        <div className="pointer-events-none absolute left-1/2 top-1/2" style={{ transform: "translate(-50%, -50%) translateZ(60px)" }}>
          <div className="relative h-[clamp(180px,44vw,250px)] w-[clamp(180px,44vw,250px)] rounded-full p-[5px] shadow-[0_50px_90px_-26px_rgba(7,29,73,0.5)]" style={{ background: "conic-gradient(from 130deg, #E6B200, #FFE890, #FFC600, #E6B200, #FFD84D, #FFC600, #E6B200)" }}>
            <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#071D49] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFC600] shadow-md">Ex · ATEX</span>
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white px-6 text-center">
              <span className="font-[family-name:var(--font-montserrat)] text-[clamp(2.4rem,7vw,3.4rem)] font-bold leading-none text-[#071D49]">2022</span>
              <span className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#778C9A]">{t.medallionYear}</span>
              <span className="mt-2 text-[10.5px] leading-snug text-[#475569]">{t.medallionSub}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutContent({ locale = "tr" }: { locale?: Locale }) {
  const t = aboutText[locale];
  const contactHref = localizeHref("/iletisim", locale);
  const productsHref = localizeHref("/urunler", locale);
  const whoProducts = whoProductIcons.map((icon, i) => ({ icon, label: t.whoProductLabels[i], pos: whoProductPos[i] }));
  const whoStats = whoStatIcons.map((icon, i) => ({ icon, ...t.whoStats[i] }));
  const pillars = pillarWords.map((word, i) => ({ word, n: pillarNumbers[i], ...t.pillars[i] }));
  return (
    <>
      {/* ===== S1 — HERO ===== */}
      <section className="relative overflow-hidden bg-white pb-16 pt-[calc(4.25rem+3rem)] sm:pb-20 lg:pb-24 lg:pt-[calc(4.25rem+4.5rem)]">
        {/* arka plan dekoru */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <div className="absolute inset-0 opacity-[0.03]" style={gridStyle} />
          <Hexagon className="absolute left-[3%] top-[42%] h-40 w-40 text-[#071D49]/[0.05]" />
          <Hexagon className="absolute right-[42%] top-[8%] h-24 w-24 text-[#FFC600]/[0.14]" />
          <div className="absolute right-[7%] top-[16%] h-28 w-28 opacity-50" style={{ backgroundImage: "radial-gradient(rgba(7,29,73,0.2) 1.3px, transparent 1.3px)", backgroundSize: "16px 16px" }} />
          <span className="absolute left-[4%] top-[22%] font-mono text-[10px] tracking-widest text-[#778C9A]/45">N 40.77° · E 29.92°</span>
          <span className="absolute right-[7%] bottom-[34%] font-mono text-[10px] tracking-widest text-[#778C9A]/45">FIG.01 — REFINERY</span>
          <div className="absolute right-0 top-0 h-[60%] w-1/2 bg-[radial-gradient(ellipse_at_top_right,rgba(255,198,0,0.07),transparent_60%)]" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-[family-name:var(--font-montserrat)] text-[22vw] font-extrabold leading-none tracking-tighter text-[#071D49]/[0.03]">
            ADANEX
          </span>
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <Label>{t.heroLabel}</Label>
            <h1 className="mt-5 max-w-[15ch] font-[family-name:var(--font-montserrat)] text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#071D49]">
              {t.heroTitlePre}
              <span style={{ color: YELLOW }}>{t.heroTitleAccent}</span>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#475569] sm:text-base">
              {t.heroDesc}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#about-detail" className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#FFC600] px-8 text-[15px] font-semibold text-[#071D49] shadow-[0_14px_34px_-12px_rgba(255,198,0,0.6)] ring-1 ring-black/5 transition hover:brightness-[1.06] active:scale-[0.98]">
                {t.heroCtaAbout}
                <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a href={contactHref} className="inline-flex h-[52px] items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-8 text-[15px] font-semibold text-[#071D49] transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]">
                {t.heroCtaContact}
              </a>
            </div>
          </Reveal>

          {/* sağ — organik blob + sertifika kartı */}
          <Reveal delay={120}>
            <div className="relative mx-auto w-full max-w-md lg:ml-auto">
              <div
                className="adx-anim-float-slow relative aspect-square w-full overflow-hidden border-[3px] border-[#FFC600] shadow-[0_50px_100px_-45px_rgba(7,29,73,0.55)]"
                style={{ borderRadius: "58% 42% 56% 44% / 46% 48% 52% 54%" }}
              >
                <Image src="/about-refinery.jpg" alt={t.refineryAlt} fill sizes="(min-width:1024px) 42vw, 100vw" unoptimized className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071D49]/35 via-transparent to-transparent" />
              </div>
              <svg className="adx-anim-spin-slow pointer-events-none absolute -right-3 top-2 h-24 w-24 text-[#FFC600]/35" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" style={{ transformOrigin: "center" }} aria-hidden>
                <circle cx="50" cy="50" r="46" strokeDasharray="2 6" />
                <circle cx="50" cy="50" r="30" />
              </svg>
              {/* sertifika kartı */}
              <div className="adx-anim-float absolute -bottom-4 -left-2 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_28px_60px_-26px_rgba(7,29,73,0.4)] sm:-left-6">
                <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#778C9A]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#071D49]" /> {t.certsLabel}
                </span>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {["ATEX", "IECEx", "CE", "ISO", "TSE"].map((c) => (
                    <span key={c} className="rounded-lg border border-[#E5E7EB] bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-bold text-[#071D49]">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

      </section>

      {/* ===== S3 — BİZ KİMİZ? ===== */}
      <section id="about-detail" className="relative overflow-hidden bg-[#FFFAEE] py-20 scroll-mt-24 sm:py-24 lg:py-28">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:px-8">
          {/* SAĞ (metin) — heronun tersi: foto solda, yazı sağda */}
          <Reveal className="relative lg:order-2">
            <span className="pointer-events-none absolute -left-2 -top-14 select-none font-[family-name:var(--font-montserrat)] text-[7rem] font-extrabold leading-none tracking-tight text-[#071D49]/[0.05] sm:text-[9rem]" aria-hidden>
              2022
            </span>
            <div className="relative">
              <Label>{t.whoLabel}</Label>
              <h2 className="mt-5 max-w-[16ch] font-[family-name:var(--font-montserrat)] text-[clamp(1.9rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#071D49]">
                {t.whoTitlePre}
                <span style={{ color: YELLOW }}>{t.whoTitleAccent}</span>
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#475569] sm:text-base">
                {t.whoDesc}
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {t.whoFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-[14px] font-medium text-[#071D49]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFC600]/15 text-[#071D49] ring-1 ring-inset ring-[#FFC600]/40"><Check className="h-3.5 w-3.5" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href={productsHref} className="group mt-8 inline-flex h-12 items-center gap-2 text-[15px] font-semibold text-[#071D49]">
                {t.whoMore}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFC600] text-[#071D49] transition group-hover:translate-x-1"><Arrow className="h-4 w-4" /></span>
              </a>
            </div>
          </Reveal>

          {/* SOL — blob + yüzen rozetler + istatistik */}
          <Reveal delay={120} className="lg:order-1">
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              <div
                className="relative aspect-square w-full overflow-hidden border-[3px] border-[#FFC600] shadow-[0_50px_100px_-45px_rgba(7,29,73,0.5)]"
                style={{ borderRadius: "60% 40% 52% 48% / 48% 56% 44% 52%" }}
              >
                <Image src="/about-step-3.png" alt={t.whoImageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071D49]/25 to-transparent" />
              </div>

              {/* yüzen ürün rozetleri (lg) */}
              {whoProducts.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.label}
                    className={`absolute z-10 hidden items-center gap-2 rounded-[24px] border border-[#FFC600]/40 bg-white px-3 py-2 shadow-[0_18px_40px_-18px_rgba(7,29,73,0.35),0_0_26px_-8px_rgba(255,198,0,0.55)] transition-shadow duration-300 hover:shadow-[0_22px_48px_-16px_rgba(255,198,0,0.6)] lg:flex ${p.pos} ${i % 2 ? "adx-anim-float-slow" : "adx-anim-float"}`}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#071D49] text-[#FFC600]"><Icon className="h-4 w-4" /></span>
                    <span className="whitespace-nowrap text-[12px] font-semibold text-[#071D49]">{p.label}</span>
                  </div>
                );
              })}
            </div>

            {/* istatistik kartları */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {whoStats.map(({ icon: Icon, v, l }) => (
                <div key={l} className="flex items-center gap-2.5 rounded-2xl px-3.5 py-3 shadow-[0_18px_44px_-26px_rgba(7,29,73,0.5)]" style={{ background: "linear-gradient(140deg,#071D49,#0B295F)" }}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFC600]/12 text-[#FFC600] ring-1 ring-inset ring-[#FFC600]/25"><Icon className="h-5 w-5" /></span>
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="font-[family-name:var(--font-montserrat)] text-[17px] font-bold text-white">{v}</span>
                    <span className="text-[10.5px] font-medium leading-tight text-[#C7D2FE]/75">{l}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== S4 — MİSYON / VİZYON / DEĞERLER / HEDEFLER (3D tipografi) ===== */}
      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28" style={{ background: "linear-gradient(160deg, #071D49 0%, #0B295F 100%)" }}>
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(255,198,0,0.06),transparent_60%)]" />
          {[{ l: "12%", t: "20%", d: "0s" }, { l: "82%", t: "32%", d: "1.5s" }, { l: "66%", t: "76%", d: "3s" }, { l: "26%", t: "70%", d: "2.2s" }].map((p, i) => (
            <span key={i} className="adx-anim-particle absolute h-1 w-1 rounded-full bg-[#FFC600]" style={{ left: p.l, top: p.t, animationDelay: p.d, animationDuration: "9s", boxShadow: "0 0 10px 2px rgba(255,198,0,0.5)" }} aria-hidden />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <div className="flex justify-center"><Label light>{t.identityLabel}</Label></div>
          </Reveal>

          <div className="mt-12 flex flex-col gap-16 sm:mt-16 lg:gap-20">
            {pillars.map((b, i) => {
              const wordLeft = i % 2 === 0;
              return (
                <div key={b.word} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                  <Reveal className={wordLeft ? "" : "lg:order-2"}>
                    <Giant3DWord>{b.word}</Giant3DWord>
                  </Reveal>
                  <Reveal delay={120} className={`relative ${wordLeft ? "" : "lg:order-1"}`}>
                    <span
                      aria-hidden
                      className={`absolute top-2.5 hidden h-px w-14 lg:block ${wordLeft ? "-left-14 bg-gradient-to-l from-[#FFC600] to-transparent" : "-right-14 bg-gradient-to-r from-[#FFC600] to-transparent"}`}
                    />
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[13px] font-bold text-[#FFC600]">{b.n}</span>
                      <span className="h-px w-8 bg-[#FFC600]" />
                      <span className="font-[family-name:var(--font-montserrat)] text-[13px] font-bold uppercase tracking-[0.2em] text-white">{b.title}</span>
                    </div>
                    {b.text ? (
                      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#C7D2FE]/80 sm:text-base">{b.text}</p>
                    ) : (
                      <ul className="mt-5 grid max-w-md gap-2.5 sm:grid-cols-2">
                        {b.list?.map((v) => (
                          <li key={v} className="flex items-center gap-2.5 text-[15px] font-medium text-white">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC600]/15 text-[#FFC600] ring-1 ring-inset ring-[#FFC600]/40"><Check className="h-3 w-3" /></span>
                            {v}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== S5 — NEDEN ADANEX (yörünge ekosistemi) ===== */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 opacity-[0.03]" style={gridStyle} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center"><Label>{t.whyLabel}</Label></div>
            <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-[clamp(1.8rem,3.6vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#071D49]">
              {t.whyTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-base">
              {t.whyDesc}
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-10 sm:mt-14">
            <OrbitWheel locale={locale} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
