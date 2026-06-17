/**
 * Üst navbar çubuğu ile footer — aynı cam tonu.
 * Footer çok daha uzun olduğundan gradient tek başına uzayınca navbar’dan farklı görünür;
 * üstte navbar ile aynı yükseklikte şerit + altta düz taban kullanılır.
 */

export const NAV_BAR_SURFACE_CLASS =
  "bg-white shadow-[0_4px_24px_-8px_rgba(15,23,42,0.06)]";

const NAV_GLASS_SHADOW_BLUR =
  "shadow-[0_4px_24px_-8px_rgba(15,23,42,0.06)] backdrop-blur-2xl backdrop-saturate-150";

/** Navbar sm yüksekliği ile aynı — üst cam şeridi */
export const NAV_BAR_STRIP_HEIGHT_CLASS = "h-[4.25rem]";

/**
 * Footer tam yüzeyi: navbar alt ucundaki beyaza yakın ton (`white/78`) + üstte navbar ile özdeş gradient şerit.
 * Böylece hem koyu CTA üzerinde hem açık sayfada navbar ile aynı renk algısı oluşur.
 */
export const NAV_BAR_FOOTER_SURFACE_CLASS = `relative border-t border-white/50 bg-white/78 ${NAV_GLASS_SHADOW_BLUR}`;

/** Navbar ile birebir üst gradient — sadece şerit yüksekliği kadar */
export const NAV_BAR_FOOTER_TOP_STRIP_CLASS =
  `pointer-events-none absolute inset-x-0 top-0 ${NAV_BAR_STRIP_HEIGHT_CLASS} bg-gradient-to-b from-white/92 via-white/85 to-transparent`;
