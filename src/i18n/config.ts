/**
 * i18n çekirdeği — TR kök `/`'te (önek yok), EN `/en/...` altında aynı slug'larla.
 * Bileşenler `locale` prop'u veya `localeFromPathname` ile dili belirler; metinler
 * bileşen içi `{ tr, en }` sözlüklerinden ya da locale-aware veri erişimcilerinden gelir.
 */

export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Pathname'den aktif dili türetir (`/en` veya `/en/...` → "en", aksi halde "tr"). */
export function localeFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "tr";
}

/**
 * Yerel (site içi) bir bağlantıyı aktif dile göre önekler.
 * - TR: değişmez.
 * - EN: `/` → `/en`, `/x` → `/en/x`. Harici (`http`) veya `#` bağlantılar dokunulmaz.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === "tr") return href;
  if (!href.startsWith("/")) return href; // harici / mailto / tel / anchor
  if (href === "/") return "/en";
  return `/en${href}`;
}

/**
 * Mevcut pathname'i hedef dile çevirir (dil değiştirici için).
 * `/urunler/x` ↔ `/en/urunler/x`.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const bare = isEn ? pathname.replace(/^\/en/, "") || "/" : pathname;
  return target === "en" ? (bare === "/" ? "/en" : `/en${bare}`) : bare;
}
