/** İçerik ve gerçek site bağlantıları — kaynak: https://www.adanex.com.tr/ */

import { categories as productPages, getCategories } from "./products";
import { localizeHref, type Locale } from "@/i18n/config";

export const site = {
  name: "Adanex Elektrik",
  tagline: "Exproof ürünler, EMT boruları ve kablo rakorları",
  origin: "https://www.adanex.com.tr",
  phone: "+90 (507) 397 41 01",
  phoneTel: "+905073974101",
  email: "info@adanex.com.tr",
  address: "Sanayi, Koray Sk. 16a, 41060 İzmit/Kocaeli",
  hours: "09:00 – 18:00",
  catalogUrl: "https://www.adanex.com.tr/wp-content/uploads/2025/12/urun-katalog-fast.pdf",
} as const;

/**
 * Sosyal medya — profil URL’lerini güncelleyin.
 * (Tahmini yollar; ulaşmazsa siteden doğrulayın.)
 */
export const socialLinks = [
  {
    id: "linkedin" as const,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/adanexelektrik/",
  },
  {
    id: "instagram" as const,
    label: "Instagram",
    href: "https://www.instagram.com/adanexelektrik",
  },
  {
    id: "facebook" as const,
    label: "Facebook",
    href: "https://www.facebook.com/adanexelektrik",
  },
  {
    id: "youtube" as const,
    label: "YouTube",
    href: "https://www.youtube.com/@adanexelektrik",
  },
] as const;

/** Navbar dil seçici — flagcdn.com ISO kodu (örn. tr, gb) */
export const localeChoices = [
  {
    id: "tr" as const,
    href: "/",
    country: "Türkiye",
    languageLabel: "Türkçe",
    flagCode: "tr",
  },
  {
    id: "en" as const,
    href: "/en",
    country: "United Kingdom",
    languageLabel: "English",
    flagCode: "gb",
  },
] as const;

export const productCategories = [
  {
    title: "Kablo Rakor ve Aksesuarları",
    description:
      "Kabloları sağlam bağlayan güvenli, dayanıklı ve profesyonel endüstriyel çözümler.",
    href: "/urunler/kablo-rakor",
  },
  {
    title: "Exproof Elektrik Malzemeleri",
    description:
      "ATEX belgeli exproof ürünlerle tehlikeli alanlar için güvenli ve dayanıklı çözümler.",
    href: "/urunler/exproof-urunler",
  },
  {
    title: "EMT Boru ve Aksesuarları",
    description:
      "Elektrik hatlarında güvenli montaj ve dayanıklı koruma sağlayan sistemler.",
    href: "/urunler/emt-boru",
  },
  {
    title: "Spiral Boru Ve Aksesuarları",
    description:
      "Kabloları koruyan esnek, dayanıklı ve güvenli endüstriyel montaj çözümleri.",
    href: "/urunler/spiral-boru",
  },
  {
    title: "Gemi Malzemeleri",
    description:
      "Denizcilik uygulamalarında güvenli elektrik bağlantısı; dayanıklı ve uzun ömürlü ürünler.",
    href: "/urunler/gemi-malzemeleri",
  },
  {
    title: "Hareketli Kablo Kanalları",
    description:
      "Makinelerde kablo hareketlerini düzenleyen dayanıklı endüstriyel çözümler.",
    href: "/urunler/hareketli-kablo-kanallari",
  },
  {
    title: "Exproof Fan Grubu",
    description:
      "Patlayıcı ortamlar için güvenli havalandırma sağlayan dayanıklı ve uzun ömürlü fanlar.",
    href: "/urunler/exproof-fan",
  },
] as const;

export const nav = [
  { label: "Anasayfa", href: "/" },
  {
    label: "Kurumsal",
    children: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
      {
        label: "Kişisel Verilerin Korunması",
        href: "/kisisel-verilerin-korunmasi",
      },
    ],
  },
  {
    label: "Ürünler",
    children: productPages.map((c) => ({
      label: c.title,
      href: c.ready ? `/urunler/${c.slug}` : c.externalHref,
    })),
  },
  { label: "Sertifikalar", href: "/sertifikalar" },
  { label: "E-Katalog", href: site.catalogUrl },
  { label: "Blog", href: "/blog" },
  { label: "İletişim", href: "/iletisim" },
] as const;

/** Hero başlık (Amplemarket tarzı iki satır + vurgu). */
export const heroSlogan = {
  lead: "Endüstriyel Gücün Arkasındaki",
  accent: "Güvenilir Çözüm Ortağı",
} as const;

/** Hero marketing metinleri (navbar altı blok). */
export const heroCopy = {
  eyebrow: "EXPROOF · EMT · KABLO RAKORU",
  description:
    "Exproof ekipmanlar, EMT sistemleri ve endüstriyel bağlantı çözümlerinde güvenilir tedarik ve teknik destek.",
  trust: "Kocaeli · Endüstriyel elektrik tedariki",
} as const;

/**
 * Hero MP4 — `public/` altından kök yol (örn. `/videos/hero-futurist.mp4`).
 * JPEG kare dizisi aktifken (`heroScrollFrames.frameCount` ≥ 2) kullanılmaz.
 */
export const heroVideoSrc: string | null = null;

export const heroVideoPoster: string | null = null;

/**
 * Novves tarzı kaydırma: `public` altında `frame-0001.jpg` … JPEG dizisi + canvas (MP4 seek kasması yok).
 * `frameCount`: toplam kare sayısı (≥2). 0 iken devre dışı; MP4 scrub kullanılır.
 *
 * Örnek: ffmpeg -y -i public/videos/hero-futurist.mp4 -vf "fps=24,scale=-2:min(720\,iw)" -q:v 4 public/videos/hero-frames/frame-%04d.jpg
 */
export const heroScrollFrames: { basePath: string; frameCount: number } = {
  basePath: "/videos/hero-frames",
  /** `public/videos/hero-frames/frame-0001.jpg` … — MP4 seek yerine canvas (kasmasız). */
  frameCount: 361,
};

const uploads = `${site.origin}/wp-content/uploads`;

/** Öne çıkan ürünler — anasayfa "Öne çıkan ürünler" bölümüyle birebir (https://www.adanex.com.tr/). */
export const featuredProductCards = [
  {
    title: "Exproof Led Projektör Zone-2",
    image: `${uploads}/2026/05/Exproof-Led-Projektor-Zone-2-1024x683.jpeg`,
    href: `${site.origin}/urun/exproof-led-projektor-zone-2/`,
  },
  {
    title: "ALBATROX EX-RRV Dikey Atışlı Çatı Tipi Exproof Radyal Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.56.jpeg`,
    href: `${site.origin}/urun/albatrox-ex-rrv-dikey-atisli-cati-tipi-exproof-radyal-fan/`,
  },
  {
    title: "ALBATROX EX-T Aksiyal Kovan Tipi Exproof Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.55.jpeg`,
    href: `${site.origin}/urun/albatrox-ex-t-aksiyal-kovan-tipi-exproof-fan/`,
  },
  {
    title: "ALBATROX EX-REB Dikdörtgen Kanal Tipi Exproof Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.54-1-1024x683.jpeg`,
    href: `${site.origin}/urun/albatrox-ex-reb-dikdortgen-kanal-tipi-exproof-fan/`,
  },
  {
    title: "ALBATROX EX-RRH Yatay Atışlı Çatı Tipi Exproof Radyal Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.53.jpeg`,
    href: `${site.origin}/urun/albatrox-ex-rrh-yatay-atisli-cati-tipi-exproof-radyal-fan/`,
  },
  {
    title: "ALBATROX EX-BP Hücreli Exproof Radyal Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.52.jpeg`,
    href: `${site.origin}/urun/albatrox-ex-bp-hucreli-exproof-radyal-fan/`,
  },
  {
    title: "ALBATROX EX-C Hücreli Exproof Aksiyal Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.51.jpeg`,
    href: `${site.origin}/urun/albatrox-ex-c-hucreli-exproof-aksiyal-fan/`,
  },
  {
    title: "ALBATROX LPF Salyangoz Tipi Ex-Proof Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.50-683x1024.jpeg`,
    href: `${site.origin}/urun/albatrox-lpf-salyangoz-tipi-ex-proof-fan/`,
  },
  {
    title: "ALBATROX R Aksiyal Çatı Tipi Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.49-1024x904.jpeg`,
    href: `${site.origin}/urun/albatrox-r-aksiyal-cati-tipi-fan/`,
  },
  {
    title: "ALBATROX W Ex-Proof Aksiyan Fan",
    image: `${uploads}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.48-866x1024.jpeg`,
    href: `${site.origin}/urun/albatrox-w-ex-proof-aksiyan-fan/`,
  },
] as const;

/** Google işletme yorumları — birebir kullanıcı görüşlerinden alıntı. */
export const testimonials = [
  {
    name: "Erkan Eskiçırak",
    date: "4 ay önce",
    text: "Ne yaptığını bilen, müşteriyi ve ihtiyacını doğru tanımlayan kurumsal bir işletme, özellikle Exprof ürün grupları ve Endüstriyel çözümlerde kaliteli seçenekler sunuyor, kendilerine teşekkür ediyorum.",
  },
  {
    name: "Enes Keskin",
    date: "4 ay önce",
    text: "Atex sertifikalı, yüksek kaliteli exproof ürünler. Teknik bilgileri ve ürün çeşitliliği çok başarılı. Güvenilir bir tedarikçi.",
  },
  {
    name: "Yalçın Tanta",
    date: "4 ay önce",
    text: "Ürünler harika, fabrika sistemleri için orjinal parça ve ürünler tavsiye ederim. İhtiyaç duyulduğunda tedarik hızlı, teşekkür ediyorum.",
  },
  {
    name: "Onur Çolak",
    date: "3 ay önce",
    text: "İhtiyacıma uygun ürünü hemen tedarik ettiler.",
  },
  {
    name: "Kahraman Cankurt",
    date: "4 ay önce",
    text: "Adanex tek tercihimiz; sorunsuz ve hızlı teslimat.",
  },
  {
    name: "Orçun Uzun",
    date: "4 ay önce",
    text: "Teknik bilgi ve hizmet konusunda çok iyi destek aldım.",
  },
  {
    name: "Serdar İskece",
    date: "4 ay önce",
    text: "İyi firma, zamanında teslim.",
  },
  {
    name: "Mert Ak",
    date: "bir yıl önce",
    text: "Exproof konusunda kalite, hizmet ve tedarik desteği.",
  },
] as const;

/** Ana sayfa SSS — sıkça sorulan sorular. */
export const faqItems = [
  {
    id: "atex-exproof",
    question: "Exproof ürünler ATEX / IECEx uyumlu mu?",
    answer:
      "Ürün gamımızdaki exproof çözümler tehlikeli alan kullanımına yönelik ATEX ve ilgili standartlar çerçevesinde sunulur; projenize uygun model ve sertifikasyon bilgisini teknik ekibimizle netleştirebilirsiniz.",
  },
  {
    id: "teklif-siparis",
    question: "Teklif ve sipariş süreci nasıl işliyor?",
    answer:
      "İhtiyaç listesi veya teknik şartnamenizi ilettiğinizde uygun referansları önerir, stok ve termin bilgisini paylaşırız. Onay sonrası sipariş ve sevkiyat sürecini birlikte takip ederiz.",
  },
  {
    id: "teknik-destek",
    question: "Ürün seçimi ve montaj için teknik destek veriyor musunuz?",
    answer:
      "Evet. Kablo rakoru, EMT, exproof fan ve aydınlatma gibi ürün gruplarında seçim ve uygulama konularında ekibimizden telefon veya iletişim formu üzerinden destek alabilirsiniz.",
  },
  {
    id: "katalog",
    question: "E-katalog ve güncel ürün listesine nasıl ulaşırım?",
    answer:
      "Web sitemizdeki E-Katalog ve Ürünler bölümlerinden geniş ürün yelpazesine ulaşabilir; spesifik kod ve stok için bizimle iletişime geçebilirsiniz.",
  },
  {
    id: "teslimat",
    question: "Teslimat ve çalışma saatleri nedir?",
    answer:
      `Türkiye genelinde proje ve tedarik akışına göre sevkiyat planlanır. Çalışma saatlerimiz genelde ${site.hours} arasıdır; acil ihtiyaçlar için iletişim kanallarımızdan bilgi alabilirsiniz.`,
  },
] as const;

/* ================================================================== */
/* İNGİLİZCE (EN) İÇERİK + LOCALE-AWARE ERİŞİMCİLER                     */
/* ================================================================== */

/** Marka kısa tanıtımı (footer vb.) — locale'e göre. */
export const siteText = {
  tr: {
    tagline: site.tagline,
    footerAbout:
      "Exproof elektrik ekipmanları, kablo rakorları, EMT boru sistemleri ve endüstriyel bağlantı çözümlerimizle güvenliğinizi güçlendiriyoruz.",
  },
  en: {
    tagline: "Ex-proof products, EMT conduits and cable glands",
    footerAbout:
      "We strengthen your safety with ex-proof electrical equipment, cable glands, EMT conduit systems and industrial connection solutions.",
  },
} as const;

export function getSiteText(locale: Locale) {
  return siteText[locale];
}

/** Navigasyon etiketleri — locale'e göre. */
const navLabels = {
  tr: {
    home: "Anasayfa",
    company: "Kurumsal",
    about: "Hakkımızda",
    privacy: "Gizlilik Politikası",
    kvkk: "Kişisel Verilerin Korunması",
    products: "Ürünler",
    certificates: "Sertifikalar",
    catalog: "E-Katalog",
    blog: "Blog",
    contact: "İletişim",
  },
  en: {
    home: "Home",
    company: "Company",
    about: "About Us",
    privacy: "Privacy Policy",
    kvkk: "Personal Data Protection",
    products: "Products",
    certificates: "Certificates",
    catalog: "E-Catalog",
    blog: "Blog",
    contact: "Contact",
  },
} as const;

export type NavItem =
  | { label: string; href: string }
  | { label: string; children: { label: string; href: string }[] };

/** Locale'e göre navigasyon ağacı (ürün başlıkları çevrilir; hrefler ham, bileşen localize eder). */
export function getNav(locale: Locale): NavItem[] {
  const l = navLabels[locale];
  return [
    { label: l.home, href: "/" },
    {
      label: l.company,
      children: [
        { label: l.about, href: "/hakkimizda" },
        { label: l.privacy, href: "/gizlilik-politikasi" },
        { label: l.kvkk, href: "/kisisel-verilerin-korunmasi" },
      ],
    },
    {
      label: l.products,
      children: getCategories(locale).map((c) => ({
        label: c.title,
        href: c.ready ? `/urunler/${c.slug}` : c.externalHref,
      })),
    },
    { label: l.certificates, href: "/sertifikalar" },
    { label: l.catalog, href: site.catalogUrl },
    { label: l.blog, href: "/blog" },
    { label: l.contact, href: "/iletisim" },
  ];
}

export function getNavLabels(locale: Locale) {
  return navLabels[locale];
}

/** Hero başlık — locale'e göre. */
export function getHeroSlogan(locale: Locale) {
  return locale === "en"
    ? { lead: "Your Reliable Solution Partner", accent: "Behind Industrial Power" }
    : heroSlogan;
}

/** Hero marketing metinleri — locale'e göre. */
export function getHeroCopy(locale: Locale) {
  return locale === "en"
    ? {
        eyebrow: "EX-PROOF · EMT · CABLE GLANDS",
        description:
          "Reliable supply and technical support for ex-proof equipment, EMT systems and industrial connection solutions.",
        trust: "Kocaeli · Industrial electrical supply",
      }
    : heroCopy;
}

/** Ana sayfa SSS — locale'e göre. */
const faqItemsEn = [
  {
    id: "atex-exproof",
    question: "Are ex-proof products ATEX / IECEx compliant?",
    answer:
      "The ex-proof solutions in our range are offered for hazardous-area use within the framework of ATEX and related standards; you can clarify the model and certification details suitable for your project with our technical team.",
  },
  {
    id: "teklif-siparis",
    question: "How does the quotation and order process work?",
    answer:
      "When you send us your requirement list or technical specification, we recommend suitable references and share stock and lead-time information. After approval, we follow the order and shipment process together.",
  },
  {
    id: "teknik-destek",
    question: "Do you provide technical support for product selection and installation?",
    answer:
      "Yes. For product groups such as cable glands, EMT, ex-proof fans and lighting, you can get support from our team on selection and application by phone or via the contact form.",
  },
  {
    id: "katalog",
    question: "How can I access the e-catalog and up-to-date product list?",
    answer:
      "You can access our wide product range from the E-Catalog and Products sections of our website; for specific codes and stock, please get in touch with us.",
  },
  {
    id: "teslimat",
    question: "What are the delivery and working hours?",
    answer: `Shipments are planned across Türkiye according to project and supply flow. Our working hours are generally between ${site.hours}; for urgent needs you can get information via our contact channels.`,
  },
] as const;

export function getFaqItems(locale: Locale) {
  return locale === "en" ? faqItemsEn : faqItems;
}

/** Müşteri yorumları — locale'e göre (isimler aynı, metin çevrilir). */
const testimonialsEn = [
  {
    name: "Erkan Eskiçırak",
    date: "4 months ago",
    text: "A professional company that knows what it's doing and correctly identifies the customer and their needs. They offer quality options especially in ex-proof product groups and industrial solutions. Thank you.",
  },
  {
    name: "Enes Keskin",
    date: "4 months ago",
    text: "ATEX-certified, high-quality ex-proof products. Their technical knowledge and product variety are excellent. A reliable supplier.",
  },
  {
    name: "Yalçın Tanta",
    date: "4 months ago",
    text: "Great products; I recommend the original parts and products for factory systems. Supply is fast when needed — thank you.",
  },
  {
    name: "Onur Çolak",
    date: "3 months ago",
    text: "They supplied the product I needed right away.",
  },
  {
    name: "Kahraman Cankurt",
    date: "4 months ago",
    text: "Adanex is our only choice; smooth and fast delivery.",
  },
  {
    name: "Orçun Uzun",
    date: "4 months ago",
    text: "I received excellent support in terms of technical knowledge and service.",
  },
  {
    name: "Serdar İskece",
    date: "4 months ago",
    text: "Good company, on-time delivery.",
  },
  {
    name: "Mert Ak",
    date: "a year ago",
    text: "Quality, service and supply support in ex-proof products.",
  },
] as const;

export function getTestimonials(locale: Locale) {
  return locale === "en" ? testimonialsEn : testimonials;
}

/** Öne çıkan ürün başlıkları — İngilizce (ALBATROX ve model kodları korunur). */
const featuredProductTitlesEn = [
  "Ex-Proof LED Floodlight Zone-2",
  "ALBATROX EX-RRV Vertical Discharge Roof-Type Ex-Proof Radial Fan",
  "ALBATROX EX-T Axial Tube-Type Ex-Proof Fan",
  "ALBATROX EX-REB Rectangular Duct-Type Ex-Proof Fan",
  "ALBATROX EX-RRH Horizontal Discharge Roof-Type Ex-Proof Radial Fan",
  "ALBATROX EX-BP Cell-Type Ex-Proof Radial Fan",
  "ALBATROX EX-C Cell-Type Ex-Proof Axial Fan",
  "ALBATROX LPF Scroll-Type Ex-Proof Fan",
  "ALBATROX R Axial Roof-Type Fan",
  "ALBATROX W Ex-Proof Axial Fan",
] as const;

/**
 * Öne çıkan ürün kartları için yerel hedef rotalar (index sırası featuredProductCards ile aynı).
 * İlk kart aydınlatma ürünü → exproof-urunler; geri kalanı ALBATROX fan → exproof-fan.
 * Eski sitedeki `/urun/...` bağlantıları yerine yerel kategori sayfalarına gider.
 */
const featuredHrefs = [
  "/urunler/exproof-urunler",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
  "/urunler/exproof-fan",
] as const;

/** Öne çıkan ürün kartları — locale'e göre başlık çevrilir, href yerel rotaya çevrilir. */
export function getFeaturedProductCards(locale: Locale) {
  return featuredProductCards.map((c, i) => ({
    ...c,
    title: locale === "en" ? (featuredProductTitlesEn[i] ?? c.title) : c.title,
    href: localizeHref(featuredHrefs[i] ?? "/urunler", locale),
  }));
}
