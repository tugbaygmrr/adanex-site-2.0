import Link from "next/link";
import { EditorialCta } from "@/components/blog/editorial-cta";
import {
  caveat,
  playfair,
  NAVY,
  YELLOW,
  Tape,
  StickerProduct,
  Polaroid,
  HandNote,
  NumberBadge,
  DoodleArrow,
  CertSticker,
  Sparkle,
  Pin,
} from "@/components/blog/editorial-kit";
import { localizeHref, type Locale } from "@/i18n/config";

/* ------------------------------------------------------------------ */
/* Görsel varlıkları — public/ altındaki gerçek ürün & saha görselleri  */
/* ------------------------------------------------------------------ */
const PROD = {
  lightingZone1: "/products/exproof/exproof-led-projektor-zone-1.png",
  lightingZone2: "/products/exproof/exproof-led-projektor-zone-2.png",
  junctionBox: "/products/exproof/exproof-buat-kutusu.png",
  emtConduit: "/products/emt/v2/emt-dissiz-galvanizli-celik-boru.png",
  emtAccessory: "/products/emt/v2/emt-sikmali-tip-rakor-celik.png",
  cableGland: "/products/gemi/emc-ip68-pirinc-kablo-rakor-nikel.png",
  cableGland2: "/products/gemi/topraklamali-pirinc-kablo-rakor.png",
  spiral: "/products/spiral/celik-spiral-boru.png",
  controlPanel: "/products/exproof/exproof-kumanda-kutulari.png",
  controlStation: "/products/exproof/exproof-vinc-kumanda-kutulari.png",
  fan: "/products/fan/albatrox-ex-c-hucreli-aksiyal-fan.png",
  beacon: "/products/exproof/exproof-flasorlu-siren.png",
  gasDetector: "/products/exproof/exproof-gaz-dedektoru.png",
} as const;

const PHOTO = {
  refinery: "/about-refinery.jpg",
  hero: "/about-hero.png",
  collage: "/about-collage.png",
  site1: "/about-step-1.png",
  site2: "/about-step-2.png",
  site3: "/about-step-3.png",
  site4: "/about-step-4.png",
  site5: "/about-step-5.png",
  mission1: "/mission-photo-1.png",
  mission2: "/mission-photo-2.png",
} as const;

const CERT = (n: number) => `/certs/sertifika-${n}.webp`;

/* ------------------------------------------------------------------ */
/* Tüm editöryel UI metni — locale sözlüğü                              */
/* ------------------------------------------------------------------ */
const articleText = {
  tr: {
    crumbCase: "Vaka İncelemesi",
    crumbField: "ATEX Saha",
    issue: "Sayı № 07",
    sector: "Endüstriyel Elektrik",
    read: "9 dk okuma",

    insideKicker: "İçindekiler",
    insideTitle: "Bu projenin içinde ne var?",
    insideDesc:
      "Bir petrokimya tesisinin tehlikeli alan altyapısını oluşturan altı temel ürün ailesi — tek bir blueprint üzerinde.",
    technicalNote: "Teknik Not",
    technicalNoteBody: "Tüm bağlantılar Ex d / Ex e sertifikalı. IP66 koruma sınıfı.",
    blueprintAria: "ATEX saha planı teknik çizimi",
    figTitle: "FIG. 01 — ATEX SAHA PLANI",
    figScale: "ÖLÇEK 1:200 · ZONE 1 / ZONE 2",
    figRev: "REV. 03 · ADANEX ELEKTRİK",
    reactor: "REAKTÖR",

    insideItems: [
      { title: "Exproof Aydınlatma", note: "Zone 1 · IIC LED projektör" },
      { title: "Exproof Buat Kutusu", note: "Alüminyum gövde, IP66" },
      { title: "EMT Boru", note: "Galvaniz çelik, dişsiz" },
      { title: "Kablo Rakoru", note: "EMC · IP68 pirinç" },
      { title: "Spiral Boru", note: "Esnek çelik koruma" },
      { title: "Kumanda Panosu", note: "Exproof terminal pano" },
    ],

    storyKicker: "Proje Hikâyesi",
    storyTitleA: "Petrokimya",
    storyTitleB: "Tesisinde",
    storyTitleEm: "ATEX",
    storyTitleC: "Uyumlu Altyapı",
    storyP1:
      "ir akaryakıt rafinerisinin genişleme yatırımında, Zone 1 ve Zone 2 olarak sınıflandırılmış sahaların tüm elektrik altyapısı yeniden tasarlandı. Exproof aydınlatmadan kablo rakorlarına kadar her bileşen ATEX ve IECEx standartlarına göre seçildi.",
    storyDrop: "B",
    storyP2:
      "Adanex mühendislik ekibi; saha keşfi, ürün seçimi ve montaj denetimi aşamalarında çözüm ortağı olarak yer aldı. Sonuç: korozyona dayanıklı, uzun ömürlü ve denetime hazır bir tesis altyapısı.",
    storyCta: "Projeyi İncele",
    storyQuote: "“Saha sınıflandırması doğru yapılınca gerisi mühendislik.” — Saha Şefi",
    storyPhoto1Alt: "Rafineri sahası gece görünümü",
    storyPhoto1Caption: "Saha — gece vardiyası",
    storyPhoto2Alt: "Endüstriyel montaj çalışması",
    storyPhoto2Caption: "Montaj denetimi",
    storyPhoto3Alt: "Saha ekibi",
    storyPhoto3Caption: "Keşif & ölçüm",
    specTitle: "Spesifikasyon",
    specZone: "Zone",
    specProtection: "Koruma",
    specGas: "Gaz Grubu",

    spotlightKicker: "Ürün Vitrini",
    spotlightTitle: "Sahnedeki kahramanlar",
    spotlightNote: "her biri kesilip yapıştırılmış gibi ✂",
    spotlight: [
      { title: "Exproof Aydınlatma", note: "Zone 2 LED projektör" },
      { title: "Kablo Rakorları", note: "Topraklamalı pirinç" },
      { title: "EMT Boru", note: "Galvaniz çelik hat" },
      { title: "Spiral Boru", note: "Esnek çelik koruma" },
      { title: "Exproof Fan", note: "Hücreli aksiyal" },
    ],

    notesTitle: "Mühendislik Notları",
    notesSub: "saha öncesi kontrol listesi ↓",
    checklist: [
      "Zone 1 & Zone 2 uyumlu",
      "ATEX sertifikalı",
      "IECEx onaylı",
      "IP66 koruma sınıfı",
      "Korozyona dayanıklı",
      "Denizcilik uygulamaları",
    ],
    notesApproved: "hepsi onaylandı — saha hazır ✓",
    notesKicker: "Saha Standartları",
    notesRightTitle: "Her ürün, denetime hazır olacak şekilde seçildi.",
    notesRightDesc:
      "Patlayıcı ortam direktifleri, koruma sınıfları ve korozyon dayanımı; ürün seçiminin değil, tasarımın bir parçasıdır.",
    ip66Sub: "Koruma",

    timelineKicker: "Zaman Çizelgesi",
    timelineTitle: "Projenin kilometre taşları",
    timeline: [
      "Saha keşfi & sınıflandırma",
      "ATEX ürün seçimi",
      "Montaj & kablolama",
      "Devreye alma & test",
      "Denetim & sertifikasyon",
    ],

    relatedKicker: "İlgili Ürünler",
    relatedTitle: "Bu projeyle birlikte gelenler",
    related: [
      { title: "Exproof Buat Kutusu", note: "IP66 alüminyum" },
      { title: "Exproof Aydınlatma", note: "Zone 1 projektör" },
      { title: "Kumanda İstasyonu", note: "Vinç kumanda" },
      { title: "Exproof Flaşör / Siren", note: "Sesli-ışıklı uyarı" },
      { title: "Kablo Rakoru", note: "EMC IP68 pirinç" },
      { title: "EMT Aksesuarları", note: "Sıkmalı rakor" },
    ],
    relatedReview: "İncele",
  },
  en: {
    crumbCase: "Case Study",
    crumbField: "ATEX Field",
    issue: "Issue № 07",
    sector: "Industrial Electrical",
    read: "9 min read",

    insideKicker: "Contents",
    insideTitle: "What is inside this project?",
    insideDesc:
      "The six core product families that make up the hazardous-area infrastructure of a petrochemical facility — on a single blueprint.",
    technicalNote: "Technical Note",
    technicalNoteBody: "All connections are Ex d / Ex e certified. IP66 protection class.",
    blueprintAria: "ATEX site plan technical drawing",
    figTitle: "FIG. 01 — ATEX SITE PLAN",
    figScale: "SCALE 1:200 · ZONE 1 / ZONE 2",
    figRev: "REV. 03 · ADANEX ELECTRICAL",
    reactor: "REACTOR",

    insideItems: [
      { title: "Ex-Proof Lighting", note: "Zone 1 · IIC LED floodlight" },
      { title: "Ex-Proof Junction Box", note: "Aluminum body, IP66" },
      { title: "EMT Conduit", note: "Galvanized steel, threadless" },
      { title: "Cable Gland", note: "EMC · IP68 brass" },
      { title: "Flexible Conduit", note: "Flexible steel protection" },
      { title: "Control Panel", note: "Ex-proof terminal panel" },
    ],

    storyKicker: "Project Story",
    storyTitleA: "ATEX-Compliant",
    storyTitleB: "Infrastructure at a",
    storyTitleEm: "Petrochemical",
    storyTitleC: "Facility",
    storyP1:
      "n the expansion investment of a fuel refinery, the entire electrical infrastructure of the areas classified as Zone 1 and Zone 2 was redesigned. From ex-proof lighting to cable glands, every component was selected according to ATEX and IECEx standards.",
    storyDrop: "I",
    storyP2:
      "The Adanex engineering team took part as a solution partner across the site survey, product selection and installation supervision phases. The result: a corrosion-resistant, long-lasting and audit-ready facility infrastructure.",
    storyCta: "Explore the Project",
    storyQuote: "“Once the area classification is done right, the rest is engineering.” — Site Chief",
    storyPhoto1Alt: "Refinery site at night",
    storyPhoto1Caption: "Site — night shift",
    storyPhoto2Alt: "Industrial installation work",
    storyPhoto2Caption: "Installation supervision",
    storyPhoto3Alt: "Field team",
    storyPhoto3Caption: "Survey & measurement",
    specTitle: "Specification",
    specZone: "Zone",
    specProtection: "Protection",
    specGas: "Gas Group",

    spotlightKicker: "Product Showcase",
    spotlightTitle: "The heroes on stage",
    spotlightNote: "each one looks cut and pasted ✂",
    spotlight: [
      { title: "Ex-Proof Lighting", note: "Zone 2 LED floodlight" },
      { title: "Cable Glands", note: "Earthed brass" },
      { title: "EMT Conduit", note: "Galvanized steel line" },
      { title: "Flexible Conduit", note: "Flexible steel protection" },
      { title: "Ex-Proof Fan", note: "Cell-type axial" },
    ],

    notesTitle: "Engineering Notes",
    notesSub: "pre-site checklist ↓",
    checklist: [
      "Zone 1 & Zone 2 compatible",
      "ATEX certified",
      "IECEx approved",
      "IP66 protection class",
      "Corrosion resistant",
      "Marine applications",
    ],
    notesApproved: "all approved — site ready ✓",
    notesKicker: "Field Standards",
    notesRightTitle: "Every product was selected to be audit-ready.",
    notesRightDesc:
      "Explosive-atmosphere directives, protection classes and corrosion resistance are part of the design — not just product selection.",
    ip66Sub: "Protection",

    timelineKicker: "Timeline",
    timelineTitle: "The project's milestones",
    timeline: [
      "Site survey & classification",
      "ATEX product selection",
      "Installation & wiring",
      "Commissioning & testing",
      "Audit & certification",
    ],

    relatedKicker: "Related Products",
    relatedTitle: "What comes with this project",
    related: [
      { title: "Ex-Proof Junction Box", note: "IP66 aluminum" },
      { title: "Ex-Proof Lighting", note: "Zone 1 floodlight" },
      { title: "Control Station", note: "Crane control" },
      { title: "Ex-Proof Beacon / Siren", note: "Audible-visual warning" },
      { title: "Cable Gland", note: "EMC IP68 brass" },
      { title: "EMT Accessories", note: "Compression gland" },
    ],
    relatedReview: "View",
  },
} as const;

/* ================================================================== */
/* Bölüm etiketi — küçük sarı kategori şeridi                          */
/* ================================================================== */
function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
      <span className="rounded-full bg-[#F5C518] px-3 py-1 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.22em] text-[#071D49]">
        {children}
      </span>
    </span>
  );
}

/* ================================================================== */
/* SECTION 1 (devam) — editöryel künye şeridi (hero hemen üstte)        */
/* ================================================================== */
function Masthead({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <div className="relative border-y border-[#071D49]/12 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <nav className="flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#071D49]/55">
          <Link href={localizeHref("/", locale)} className="transition hover:text-[#071D49]">
            Adanex
          </Link>
          <span aria-hidden>/</span>
          <Link href={localizeHref("/blog", locale)} className="transition hover:text-[#071D49]">
            {t.crumbCase}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-[#071D49]">{t.crumbField}</span>
        </nav>
        <div className="flex items-center gap-5 font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#071D49]/55">
          <span>{t.issue}</span>
          <span className="hidden h-3 w-px bg-[#071D49]/20 sm:block" />
          <span className="hidden sm:inline">{t.sector}</span>
          <span className="h-3 w-px bg-[#071D49]/20" />
          <span>{t.read}</span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* SECTION 2 — BU PROJENİN İÇİNDE NE VAR?                              */
/* ================================================================== */
const insideItems = [
  {
    n: 1,
    title: "Exproof Aydınlatma",
    src: PROD.lightingZone1,
    note: "Zone 1 · IIC LED projektör",
    pos: { top: "2%", left: "1%" },
    size: "h-28 w-28 sm:h-32 sm:w-32",
    rot: -7,
    arrow: "curve" as const,
  },
  {
    n: 2,
    title: "Exproof Buat Kutusu",
    src: PROD.junctionBox,
    note: "Alüminyum gövde, IP66",
    pos: { top: "0%", right: "2%" },
    size: "h-28 w-28 sm:h-32 sm:w-32",
    rot: 8,
    arrow: "loop" as const,
  },
  {
    n: 3,
    title: "EMT Boru",
    src: PROD.emtConduit,
    note: "Galvaniz çelik, dişsiz",
    pos: { top: "40%", left: "-1%" },
    size: "h-24 w-36 sm:h-28 sm:w-44",
    rot: -4,
    arrow: "straight" as const,
  },
  {
    n: 4,
    title: "Kablo Rakoru",
    src: PROD.cableGland,
    note: "EMC · IP68 pirinç",
    pos: { top: "44%", right: "0%" },
    size: "h-24 w-24 sm:h-28 sm:w-28",
    rot: 6,
    arrow: "curve" as const,
  },
  {
    n: 5,
    title: "Spiral Boru",
    src: PROD.spiral,
    note: "Esnek çelik koruma",
    pos: { bottom: "1%", left: "6%" },
    size: "h-28 w-28 sm:h-32 sm:w-32",
    rot: 5,
    arrow: "loop" as const,
  },
  {
    n: 6,
    title: "Kumanda Panosu",
    src: PROD.controlPanel,
    note: "Exproof terminal pano",
    pos: { bottom: "0%", right: "5%" },
    size: "h-28 w-24 sm:h-36 sm:w-28",
    rot: -6,
    arrow: "straight" as const,
  },
];

/** Merkez mühendislik blueprint çizimi (ATEX saha planı). */
function BlueprintPlan({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="adx-blueprint relative overflow-hidden rounded-[14px] border border-[#071D49]/15 bg-[#F7F9FC] shadow-[0_40px_80px_-50px_rgba(7,29,73,0.6)]">
        <svg viewBox="0 0 400 460" className="block h-auto w-full" role="img" aria-label={t.blueprintAria}>
          <g fill="none" stroke={NAVY} strokeOpacity="0.7" strokeWidth="1.4">
            {/* dış çerçeve + köşe işaretleri */}
            <rect x="20" y="20" width="360" height="420" strokeWidth="1.8" />
            <path d="M20 50 H40 M50 20 V40 M380 50 H360 M350 20 V40 M20 410 H40 M50 440 V420 M380 410 H360 M350 440 V420" strokeOpacity="0.5" />

            {/* depolama tankları */}
            <circle cx="110" cy="120" r="46" />
            <circle cx="110" cy="120" r="30" strokeOpacity="0.4" />
            <circle cx="110" cy="120" r="3" fill={NAVY} stroke="none" />
            <circle cx="280" cy="110" r="38" />
            <circle cx="280" cy="110" r="24" strokeOpacity="0.4" />
            <circle cx="280" cy="110" r="3" fill={NAVY} stroke="none" />

            {/* reaktör / proses ünitesi */}
            <rect x="150" y="220" width="100" height="120" rx="4" />
            <line x1="150" y1="250" x2="250" y2="250" strokeOpacity="0.35" />
            <line x1="150" y1="300" x2="250" y2="300" strokeOpacity="0.35" />
            <rect x="170" y="350" width="60" height="40" rx="3" strokeOpacity="0.55" />

            {/* boru hatları */}
            <path d="M110 166 V210 H150" />
            <path d="M280 148 V210 H250" />
            <path d="M40 380 H360" strokeDasharray="6 5" strokeOpacity="0.5" />
            <path d="M70 380 V300 H150" />
            <path d="M330 380 V260 H250" />

            {/* ölçü çizgileri */}
            <path d="M20 200 H6 M20 340 H6" strokeOpacity="0.4" />
            <path d="M8 200 V340" strokeOpacity="0.4" />
          </g>

          {/* başlık bloğu */}
          <g>
            <rect x="232" y="392" width="148" height="48" fill="#fff" stroke={NAVY} strokeOpacity="0.5" />
            <line x1="232" y1="410" x2="380" y2="410" stroke={NAVY} strokeOpacity="0.3" />
            <text x="240" y="405" fontSize="9" fontFamily="var(--font-montserrat)" fontWeight="700" fill={NAVY}>
              {t.figTitle}
            </text>
            <text x="240" y="424" fontSize="7" fontFamily="var(--font-montserrat)" fill={NAVY} opacity="0.7">
              {t.figScale}
            </text>
            <text x="240" y="435" fontSize="7" fontFamily="var(--font-montserrat)" fill={NAVY} opacity="0.7">
              {t.figRev}
            </text>
          </g>

          <text x="110" y="124" fontSize="10" textAnchor="middle" fontFamily="var(--font-montserrat)" fontWeight="700" fill={NAVY}>
            T-01
          </text>
          <text x="280" y="114" fontSize="9" textAnchor="middle" fontFamily="var(--font-montserrat)" fontWeight="700" fill={NAVY}>
            T-02
          </text>
          <text x="200" y="285" fontSize="10" textAnchor="middle" fontFamily="var(--font-montserrat)" fontWeight="700" fill={NAVY}>
            {t.reactor}
          </text>
        </svg>

        {/* blueprint üstü zone etiketleri */}
        <span className="absolute left-4 top-4 rounded bg-[#071D49] px-2 py-0.5 font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-widest text-[#F5C518]">
          Zone 1
        </span>
        <span className="absolute right-4 top-4 rounded border border-[#071D49]/30 bg-white px-2 py-0.5 font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-widest text-[#071D49]">
          Zone 2
        </span>
      </div>
      <Tape rotate={-8} className="left-1/2 top-[-14px] !w-28 -translate-x-1/2" />
    </div>
  );
}

function SectionInside({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <section className="adx-cv relative overflow-hidden py-20 sm:py-24" aria-labelledby="inside-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <Kicker>{t.insideKicker}</Kicker>
          <h2
            id="inside-heading"
            className={`${playfair.className} mt-5 max-w-[16ch] text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.04] text-[#071D49]`}
          >
            {t.insideTitle}
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#46515c]">
            {t.insideDesc}
          </p>
        </div>

        {/* ---- lg: scatter kompozisyon ---- */}
        <div className="relative mx-auto mt-16 hidden aspect-[4/3] max-w-4xl lg:block">
          <BlueprintPlan locale={locale} />
          {insideItems.map((it, idx) => (
            <div key={it.n} className="absolute" style={it.pos}>
              <div className="relative">
                <StickerProduct
                  src={it.src}
                  alt={t.insideItems[idx].title}
                  className={it.size}
                  sizes="180px"
                  rotate={it.rot}
                />
                <NumberBadge n={it.n} className="absolute -left-2 -top-2 z-20" />
                <Tape rotate={it.rot - 16} tone="paper" className="-top-3 left-8 !h-4 !w-14" />
              </div>
              <HandNote rotate={it.rot / 2} className="mt-1 block max-w-[12ch] text-[17px] leading-tight">
                {t.insideItems[idx].note}
              </HandNote>
            </div>
          ))}

          {/* serbest doodle ok'lar + yıldız */}
          <DoodleArrow variant="curve" className="absolute left-[20%] top-[20%] h-12 w-24 -rotate-12 opacity-70" />
          <DoodleArrow variant="loop" className="absolute right-[19%] bottom-[26%] h-12 w-24 rotate-6 opacity-70" />
          <Sparkle className="absolute left-[44%] top-[6%] h-6 w-6" />
          <Sparkle className="absolute right-[40%] bottom-[8%] h-5 w-5" color={NAVY} />

          {/* iğnelenmiş teknik not kartı */}
          <div className="absolute right-[-3%] top-[60%] w-44 -rotate-3 rounded-sm border border-[#071D49]/12 bg-white p-3 shadow-[0_18px_36px_-20px_rgba(7,29,73,0.5)]">
            <Pin className="absolute -top-2 left-1/2 -translate-x-1/2" />
            <p className="font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-widest text-[#071D49]/60">
              {t.technicalNote}
            </p>
            <HandNote className="mt-1 block text-[18px] leading-snug">
              {t.technicalNoteBody}
            </HandNote>
          </div>
        </div>

        {/* ---- mobil/tablet: blueprint + temiz ızgara ---- */}
        <div className="mt-12 lg:hidden">
          <BlueprintPlan locale={locale} />
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3">
            {insideItems.map((it, idx) => (
              <div key={it.n} className="relative flex flex-col items-center text-center">
                <div className="relative">
                  <StickerProduct src={it.src} alt={t.insideItems[idx].title} className={it.size} sizes="160px" rotate={it.rot} />
                  <NumberBadge n={it.n} className="absolute -left-1 -top-1" size={32} />
                </div>
                <p className="mt-3 font-[family-name:var(--font-montserrat)] text-[13px] font-bold text-[#071D49]">
                  {t.insideItems[idx].title}
                </p>
                <HandNote className="block text-[16px] leading-tight">{t.insideItems[idx].note}</HandNote>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* SECTION 3 — PROJE HİKAYESİ                                          */
/* ================================================================== */
function SectionStory({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <section className="adx-cv relative overflow-hidden bg-[#F4F2EB] py-20 sm:py-24" aria-labelledby="story-heading">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* ---- SOL — editöryel metin ---- */}
        <div className="relative">
          <Kicker>{t.storyKicker}</Kicker>
          <h2
            id="story-heading"
            className={`${playfair.className} mt-6 text-[clamp(2.3rem,5.4vw,4rem)] font-bold leading-[1.02] tracking-[-0.01em] text-[#071D49]`}
          >
            {t.storyTitleA}
            <br />
            {t.storyTitleB}{" "}
            <span className="relative inline-block italic">
              {t.storyTitleEm}
              <span className="absolute -bottom-1 left-0 h-2 w-full -rotate-1" style={{ background: YELLOW, opacity: 0.55 }} />
            </span>{" "}
            {t.storyTitleC}
          </h2>

          <p className="mt-7 max-w-lg text-[16px] leading-relaxed text-[#3b4654]">
            <span className={`${playfair.className} float-left mr-3 mt-1 text-[64px] font-bold leading-[0.7] text-[#071D49]`}>
              {t.storyDrop}
            </span>
            {t.storyP1}
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#46515c]">
            {t.storyP2}
          </p>

          <a
            href={localizeHref("/urunler", locale)}
            className="group mt-9 inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#071D49] px-8 text-[15px] font-semibold text-white shadow-[0_18px_38px_-16px_rgba(7,29,73,0.7)] transition hover:brightness-125 active:scale-[0.98]"
          >
            {t.storyCta}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          <HandNote rotate={-4} className="mt-8 block max-w-[22ch] text-[22px] leading-tight text-[#071D49]/80">
            {t.storyQuote}
            <DoodleArrow variant="straight" className="ml-2 inline-block h-6 w-16 align-middle opacity-70" />
          </HandNote>
        </div>

        {/* ---- SAĞ — polaroid yığını + stickerlar ---- */}
        <div className="relative mx-auto h-[560px] w-full max-w-md sm:h-[600px]">
          <Polaroid
            src={PHOTO.refinery}
            alt={t.storyPhoto1Alt}
            caption={t.storyPhoto1Caption}
            className="absolute left-0 top-2 w-56 sm:w-64"
            sizes="280px"
            rotate={-6}
            sway
          />
          <Polaroid
            src={PHOTO.site3}
            alt={t.storyPhoto2Alt}
            caption={t.storyPhoto2Caption}
            className="absolute right-0 top-24 w-52 sm:w-60"
            sizes="260px"
            rotate={7}
          />
          <Polaroid
            src={PHOTO.mission2}
            alt={t.storyPhoto3Alt}
            caption={t.storyPhoto3Caption}
            className="absolute bottom-6 left-6 z-10 w-48 sm:w-56"
            sizes="240px"
            rotate={4}
            ratio="aspect-[5/4]"
          />

          {/* ATEX sertifika mührü */}
          <CertSticker
            label="ATEX"
            sub="2014/34/EU"
            tone="yellow"
            size={104}
            rotate={-10}
            className="absolute -right-2 bottom-10 z-20"
          />

          {/* teknik spesifikasyon not kartı */}
          <div className="absolute -right-3 top-1 z-20 w-40 rotate-3 rounded-sm border border-[#071D49]/12 bg-white p-3 shadow-[0_18px_36px_-18px_rgba(7,29,73,0.5)]">
            <Tape rotate={-12} tone="amber" className="-top-3 left-6 !h-4 !w-16" />
            <p className="font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-widest text-[#071D49]/55">
              {t.specTitle}
            </p>
            <dl className="mt-2 space-y-1 text-[12px] text-[#46515c]">
              <div className="flex justify-between">
                <dt>{t.specZone}</dt>
                <dd className="font-semibold text-[#071D49]">1 / 2</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t.specProtection}</dt>
                <dd className="font-semibold text-[#071D49]">IP66</dd>
              </div>
              <div className="flex justify-between">
                <dt>{t.specGas}</dt>
                <dd className="font-semibold text-[#071D49]">IIC</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* SECTION 4 — ÜRÜN VİTRİNİ                                            */
/* ================================================================== */
const spotlight = [
  { title: "Exproof Aydınlatma", src: PROD.lightingZone2, note: "Zone 2 LED projektör", rot: -4 },
  { title: "Kablo Rakorları", src: PROD.cableGland2, note: "Topraklamalı pirinç", rot: 3 },
  { title: "EMT Boru", src: PROD.emtConduit, note: "Galvaniz çelik hat", rot: -3 },
  { title: "Spiral Boru", src: PROD.spiral, note: "Esnek çelik koruma", rot: 4 },
  { title: "Exproof Fan", src: PROD.fan, note: "Hücreli aksiyal", rot: -5 },
] as const;

function SectionSpotlight({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <section className="adx-cv relative overflow-hidden py-20 sm:py-24" aria-labelledby="spotlight-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Kicker>{t.spotlightKicker}</Kicker>
            <h2
              id="spotlight-heading"
              className={`${playfair.className} mt-5 text-[clamp(2rem,4.6vw,3.2rem)] font-bold leading-[1.05] text-[#071D49]`}
            >
              {t.spotlightTitle}
            </h2>
          </div>
          <HandNote rotate={-3} className="hidden max-w-[18ch] text-[20px] leading-tight text-[#071D49]/70 sm:block">
            {t.spotlightNote}
          </HandNote>
        </div>
      </div>

      {/* yatay vitrin — mobilde kaydırma, lg'de hizalı */}
      <div className="mt-14 flex snap-x gap-6 overflow-x-auto px-4 pb-6 sm:px-6 lg:mx-auto lg:max-w-6xl lg:justify-center lg:overflow-visible lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {spotlight.map((p, i) => (
          <figure
            key={p.title}
            className="group relative w-52 shrink-0 snap-center rounded-[18px] border border-[#071D49]/10 bg-white p-4 shadow-[0_30px_60px_-34px_rgba(7,29,73,0.6)] transition-transform duration-300 hover:!rotate-0 hover:-translate-y-1.5 sm:w-56"
            style={{ transform: `rotate(${p.rot}deg)` }}
          >
            <Tape rotate={p.rot - 14} tone={i % 2 ? "amber" : "paper"} className="-top-3 left-6 !h-5 !w-20" />
            <div className="relative h-44 w-full">
              <StickerProduct src={p.src} alt={t.spotlight[i].title} className="absolute inset-0" sizes="220px" edge={2} />
            </div>
            <figcaption className="mt-3 text-center">
              <p className="font-[family-name:var(--font-montserrat)] text-[14px] font-bold tracking-tight text-[#071D49]">
                {t.spotlight[i].title}
              </p>
              <HandNote className="block text-[17px] leading-tight text-[#071D49]/65">{t.spotlight[i].note}</HandNote>
            </figcaption>
            <span className="absolute bottom-3 right-4 font-[family-name:var(--font-montserrat)] text-[11px] font-bold text-[#071D49]/25">
              0{i + 1}
            </span>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/* SECTION 5 — MÜHENDİSLİK NOTLARI (defter)                            */
/* ================================================================== */
function CheckHand({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden>
      <path
        d="M4 15 C 8 17, 11 21, 12 24 C 15 14, 20 7, 26 3"
        stroke="#D64541"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionNotes({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <section className="adx-cv relative overflow-hidden bg-[#071D49] py-20 sm:py-24" aria-labelledby="notes-heading">
      {/* arka plan blueprint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,197,24,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        {/* defter kağıdı */}
        <div className="adx-notebook relative -rotate-1 rounded-[6px] p-6 pl-16 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-8 sm:pl-20">
          <Tape rotate={-6} tone="amber" className="-top-4 left-10 !w-32" />
          <Tape rotate={5} tone="amber" className="-top-4 right-10 !w-28" />
          <h2
            id="notes-heading"
            className={`${caveat.className} text-[34px] font-bold leading-none text-[#071D49] sm:text-[42px]`}
          >
            {t.notesTitle}
          </h2>
          <p className={`${caveat.className} mt-1 text-[20px] text-[#071D49]/60`}>
            {t.notesSub}
          </p>

          <ul className="mt-6 space-y-3.5">
            {t.checklist.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckHand className="h-6 w-6 shrink-0" />
                <span className={`${caveat.className} text-[23px] leading-none text-[#071D49] sm:text-[26px]`}>
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* küçük mühendislik doodle'ı + imza */}
          <div className="mt-7 flex items-end justify-between">
            <HandNote rotate={-3} className="text-[19px] text-[#071D49]/70">
              {t.notesApproved}
            </HandNote>
            <svg viewBox="0 0 60 60" className="h-14 w-14 opacity-70" aria-hidden fill="none" stroke={NAVY} strokeWidth="2">
              <circle cx="30" cy="30" r="10" />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = (i * 45 * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={30 + Math.cos(a) * 12}
                    y1={30 + Math.sin(a) * 12}
                    x2={30 + Math.cos(a) * 17}
                    y2={30 + Math.sin(a) * 17}
                  />
                );
              })}
              <circle cx="30" cy="30" r="3.5" fill={NAVY} stroke="none" />
            </svg>
          </div>
        </div>

        {/* sağ — başlık + sticker'lar */}
        <div className="relative">
          <Kicker>{t.notesKicker}</Kicker>
          <h3 className={`${playfair.className} mt-5 text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.08] text-white`}>
            {t.notesRightTitle}
          </h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
            {t.notesRightDesc}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <CertSticker label="ATEX" sub="2014/34/EU" tone="yellow" size={92} rotate={-8} />
            <CertSticker label="IECEx" sub="IEC 60079" tone="white" size={92} rotate={6} />
            <CertSticker label="IP66" sub={t.ip66Sub} tone="yellow" size={84} rotate={-4} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* SECTION 6 — PROJE ZAMAN ÇİZELGESİ (scrapbook)                       */
/* ================================================================== */
const timeline = [
  { year: "2021", title: "Saha keşfi & sınıflandırma", photo: PHOTO.site1, rot: -5, cert: false },
  { year: "2022", title: "ATEX ürün seçimi", photo: PHOTO.site2, rot: 4, cert: true, certImg: CERT(1) },
  { year: "2023", title: "Montaj & kablolama", photo: PHOTO.site4, rot: -3, cert: false },
  { year: "2024", title: "Devreye alma & test", photo: PHOTO.site5, rot: 5, cert: true, certImg: CERT(3) },
  { year: "2025", title: "Denetim & sertifikasyon", photo: PHOTO.mission1, rot: -4, cert: false },
] as const;

function SectionTimeline({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  return (
    <section className="adx-cv relative overflow-hidden py-20 sm:py-24" aria-labelledby="timeline-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <Kicker>{t.timelineKicker}</Kicker>
          <h2
            id="timeline-heading"
            className={`${playfair.className} mt-5 text-[clamp(2rem,4.6vw,3.2rem)] font-bold leading-[1.05] text-[#071D49]`}
          >
            {t.timelineTitle}
          </h2>
        </div>

        <div className="relative mt-16">
          {/* yatay çizgi (lg) */}
          <div className="absolute left-0 right-0 top-[150px] hidden h-0.5 lg:block" style={{ background: `repeating-linear-gradient(90deg, ${NAVY} 0 10px, transparent 10px 18px)`, opacity: 0.3 }} />

          <ol className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {timeline.map((item, i) => (
              <li key={item.year} className="relative flex flex-col items-center text-center">
                <div className="relative">
                  <Polaroid
                    src={item.photo}
                    alt={`${item.year} — ${t.timeline[i]}`}
                    className="w-44"
                    sizes="200px"
                    rotate={item.rot}
                    ratio="aspect-square"
                  />
                  <Tape rotate={item.rot - 12} tone="paper" className="-top-3 left-1/2 !h-4 !w-16 -translate-x-1/2" />
                  {item.cert ? (
                    <CertSticker
                      label="EX"
                      tone={i % 2 ? "navy" : "yellow"}
                      size={52}
                      rotate={item.rot + 10}
                      className="absolute -right-3 -bottom-3 z-20"
                    />
                  ) : null}
                </div>

                {/* yıl düğümü */}
                <span className="relative z-10 mt-6 flex h-3 w-3 items-center justify-center rounded-full bg-[#F5C518] ring-4 ring-white" />
                <p className={`${playfair.className} mt-3 text-[30px] font-bold leading-none text-[#071D49]`}>
                  {item.year}
                </p>
                <HandNote className="mt-1 block max-w-[16ch] text-[18px] leading-tight text-[#071D49]/75">
                  {t.timeline[i]}
                </HandNote>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* SECTION 7 — İLGİLİ ÜRÜNLER                                          */
/* ================================================================== */
const related = [
  { title: "Exproof Buat Kutusu", src: PROD.junctionBox, note: "IP66 alüminyum", rot: -3 },
  { title: "Exproof Aydınlatma", src: PROD.lightingZone1, note: "Zone 1 projektör", rot: 3 },
  { title: "Kumanda İstasyonu", src: PROD.controlStation, note: "Vinç kumanda", rot: -2 },
  { title: "Exproof Flaşör / Siren", src: PROD.beacon, note: "Sesli-ışıklı uyarı", rot: 4 },
  { title: "Kablo Rakoru", src: PROD.cableGland, note: "EMC IP68 pirinç", rot: -4 },
  { title: "EMT Aksesuarları", src: PROD.emtAccessory, note: "Sıkmalı rakor", rot: 2 },
] as const;

function SectionRelated({ locale }: { locale: Locale }) {
  const t = articleText[locale];
  const productsHref = localizeHref("/urunler", locale);
  return (
    <section className="adx-cv relative overflow-hidden bg-[#F4F2EB] py-20 sm:py-24" aria-labelledby="related-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <Kicker>{t.relatedKicker}</Kicker>
          <h2
            id="related-heading"
            className={`${playfair.className} mt-5 text-[clamp(2rem,4.6vw,3.2rem)] font-bold leading-[1.05] text-[#071D49]`}
          >
            {t.relatedTitle}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-3">
          {related.map((p, i) => (
            <a
              key={p.title}
              href={productsHref}
              className="group relative flex flex-col items-center rounded-[18px] border border-[#071D49]/10 bg-white p-5 text-center shadow-[0_26px_54px_-32px_rgba(7,29,73,0.55)] transition-transform duration-300 hover:!rotate-0 hover:-translate-y-1.5"
              style={{ transform: `rotate(${p.rot}deg)` }}
            >
              <Tape rotate={p.rot - 12} tone={i % 2 ? "amber" : "paper"} className="-top-3 left-8 !h-5 !w-20" />
              <div className="relative h-32 w-full sm:h-36">
                <StickerProduct src={p.src} alt={t.related[i].title} className="absolute inset-0" sizes="200px" edge={2} />
              </div>
              <p className="mt-3 font-[family-name:var(--font-montserrat)] text-[13px] font-bold tracking-tight text-[#071D49]">
                {t.related[i].title}
              </p>
              <HandNote className="block text-[16px] leading-tight text-[#071D49]/65">{t.related[i].note}</HandNote>
              <span className="mt-3 inline-flex items-center gap-1 font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-widest text-[#071D49]/55 transition group-hover:text-[#071D49]">
                {t.relatedReview}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* DIŞA AKTARIM — tüm editöryel gövde (hero'nun hemen altından devam)   */
/* ================================================================== */
export function EditorialArticle({ locale = "tr" }: { locale?: Locale }) {
  return (
    <article className={`adx-paper ${caveat.variable} ${playfair.variable}`}>
      <Masthead locale={locale} />
      <SectionInside locale={locale} />
      <SectionStory locale={locale} />
      <SectionSpotlight locale={locale} />
      <SectionNotes locale={locale} />
      <SectionTimeline locale={locale} />
      <SectionRelated locale={locale} />
      <EditorialCta locale={locale} />
    </article>
  );
}
