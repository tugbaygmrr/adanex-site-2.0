/** İstemci + sunucu ortak — fs/path İÇERMEZ (client bundle güvenli). */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readingMinutes: number;
  heroImage: string;
  blocks: BlogBlock[];
};

/** Kartlarda taşınan hafif alt küme (gövde olmadan — client payload küçük kalır). */
export type BlogCard = Omit<BlogPost, "blocks">;

/** Kategoriler — ürün aileleriyle hizalı; filtre çiplerinde kullanılır. */
export const BLOG_CATEGORIES = [
  "Exproof",
  "Kablo Rakoru",
  "EMT Boru",
  "Spiral Boru",
  "Gemi Malzemeleri",
  "Kablo Kanalı",
  "Genel",
] as const;

/** Kategori → ilgili ürün sayfası (varsa) ve kısa rozet etiketi. */
export const CATEGORY_META: Record<
  string,
  { short: string; productHref?: string }
> = {
  Exproof: { short: "EX", productHref: "/urunler/exproof-urunler" },
  "Kablo Rakoru": { short: "RKR", productHref: "/urunler/kablo-rakor" },
  "EMT Boru": { short: "EMT", productHref: "/urunler/emt-boru" },
  "Spiral Boru": { short: "SPR", productHref: "/urunler/spiral-boru" },
  "Gemi Malzemeleri": { short: "GMI", productHref: "/urunler/gemi-malzemeleri" },
  "Kablo Kanalı": { short: "KNL", productHref: "/urunler/hareketli-kablo-kanallari" },
  Genel: { short: "GEN" },
};

/** Tarihi okunaklı TR biçime çevirir (2026-02-17 → 17 Şubat 2026). */
export function formatDateTR(iso: string): string {
  const months = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
  ];
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${months[m - 1]} ${y}`;
}

/** Tarihi okunaklı EN biçime çevirir (2026-02-17 → February 17, 2026). */
export function formatDateEN(iso: string): string {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${months[m - 1]} ${d}, ${y}`;
}

export function formatDate(iso: string, locale: "tr" | "en"): string {
  return locale === "en" ? formatDateEN(iso) : formatDateTR(iso);
}

/** Kategori (kanonik TR anahtar) → İngilizce görünen etiket. */
export const CATEGORY_LABELS_EN: Record<string, string> = {
  Exproof: "Ex-Proof",
  "Kablo Rakoru": "Cable Glands",
  "EMT Boru": "EMT Conduit",
  "Spiral Boru": "Flexible Conduit",
  "Gemi Malzemeleri": "Marine",
  "Kablo Kanalı": "Cable Chains",
  Genel: "General",
};

/** Kategori anahtarının locale'e göre görünen etiketi. */
export function getCategoryLabel(key: string, locale: "tr" | "en"): string {
  return locale === "en" ? CATEGORY_LABELS_EN[key] ?? key : key;
}
