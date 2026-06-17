import { site } from "@/lib/site";

const base = `${site.origin}/wp-content/uploads`;

/**
 * Görseller doğrudan canlı Adanex sitesinden (aynı CDN yolları).
 * @see https://www.adanex.com.tr/
 */
export const productShowcaseTiles = [
  {
    src: `${base}/2025/11/kablo-rakor-aksesuarlari.png`,
    title: "Kablo Rakor ve Aksesuarları",
    href: "/urunler/kablo-rakor",
    tall: true,
  },
  {
    src: `${base}/2025/11/exproof-urunler.png`,
    title: "Exproof Elektrik Malzemeleri",
    href: "/urunler/exproof-urunler",
    tall: false,
  },
  {
    src: `${base}/2026/01/Adanex-banner-1.webp`,
    title: "Endüstriyel çözümler",
    href: "/urunler",
    tall: true,
  },
  {
    src: `${base}/2025/11/emt-boru-aksesuarlari.png`,
    title: "EMT Boru ve Aksesuarları",
    href: "/urunler/emt-boru",
    tall: false,
  },
  {
    src: `${base}/2025/11/spiral-boru-aksesuarlari.png`,
    title: "Spiral Boru Ve Aksesuarları",
    href: "/urunler/spiral-boru",
    tall: true,
  },
  {
    src: `${base}/2025/11/gemi-malzemeleri.png`,
    title: "Gemi Malzemeleri",
    href: "/urunler/gemi-malzemeleri",
    tall: false,
  },
  {
    src: `${base}/2025/11/hareketli-kablo-kanallari.png`,
    title: "Hareketli Kablo Kanalları",
    href: "/urunler/hareketli-kablo-kanallari",
    tall: false,
  },
  {
    src: `${base}/2025/11/exproof-urunler-2_adanex.webp`,
    title: "Exproof ürün gamı",
    href: "/urunler/exproof-urunler",
    tall: true,
  },
  {
    src: `${base}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.56.jpeg`,
    title: "ALBATROX EX-RRV Exproof Fan",
    href: "/urunler",
    tall: false,
  },
  {
    src: `${base}/2026/01/spiral-boru-banner_adanex.webp`,
    title: "Spiral boru sistemleri",
    href: "/urunler/spiral-boru",
    tall: false,
  },
  {
    src: `${base}/2026/05/WhatsApp-Image-2026-05-04-at-14.29.54-1-1024x683.jpeg`,
    title: "ALBATROX EX-REB Kanal Fan",
    href: "/urunler",
    tall: true,
  },
  {
    src: `${base}/2026/01/Exproof-Evo-Tank-Aydinlatma_adanex-e1769089960612.webp`,
    title: "Exproof Evo Tank Aydınlatma",
    href: "/urunler",
    tall: false,
  },
] as const;
