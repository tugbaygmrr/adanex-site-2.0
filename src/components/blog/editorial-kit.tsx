import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { Caveat, Playfair_Display } from "next/font/google";

/* ------------------------------------------------------------------ */
/* Editorial tipografi — el yazısı (Caveat) + dergi serifi (Playfair)  */
/* ------------------------------------------------------------------ */
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

/* Brief paleti — premium editöryel */
export const NAVY = "#071D49";
export const YELLOW = "#F5C518";
export const PAPER = "#FBFAF6";

/** Sticker kesim kenarı — şeffaf PNG çevresinde beyaz "etiket" konturu + gölge. */
function stickerEdge(px = 2.2): string {
  const ring = Array.from({ length: 8 })
    .map((_, i) => {
      const a = (i * 45 * Math.PI) / 180;
      return `drop-shadow(${(Math.cos(a) * px).toFixed(2)}px ${(Math.sin(a) * px).toFixed(2)}px 0 #fff)`;
    })
    .join(" ");
  return `${ring} drop-shadow(0 20px 18px rgba(7,29,73,0.24))`;
}

/* ------------------------------------------------------------------ */
/* Maskeleme bandı (washi tape)                                        */
/* ------------------------------------------------------------------ */
export function Tape({
  className = "",
  rotate = 0,
  tone = "amber",
  style,
}: {
  className?: string;
  rotate?: number;
  tone?: "amber" | "paper" | "navy";
  style?: CSSProperties;
}) {
  const bg =
    tone === "amber"
      ? "rgba(245,197,24,0.52)"
      : tone === "navy"
        ? "rgba(7,29,73,0.42)"
        : "rgba(255,253,247,0.62)";
  return (
    <span
      aria-hidden
      className={`adx-tape pointer-events-none absolute z-30 block h-6 w-24 ${className}`}
      style={{ backgroundColor: bg, transform: `rotate(${rotate}deg)`, ...style }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Sticker kesim ürün — şeffaf PNG, beyaz kontur, hafif eğik           */
/* ------------------------------------------------------------------ */
export function StickerProduct({
  src,
  alt,
  className = "",
  sizes = "200px",
  rotate = 0,
  edge = 2.4,
  float = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  rotate?: number;
  edge?: number;
  float?: boolean;
}) {
  return (
    <div
      className={`relative ${float ? "adx-anim-float-tiny" : ""} ${className}`}
      style={
        {
          "--adx-rot": `${rotate}deg`,
          transform: float ? undefined : `rotate(${rotate}deg)`,
        } as CSSProperties
      }
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized
        className="object-contain"
        style={{ filter: stickerEdge(edge) }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Polaroid fotoğraf                                                   */
/* ------------------------------------------------------------------ */
export function Polaroid({
  src,
  alt,
  caption,
  className = "",
  sizes = "320px",
  rotate = 0,
  ratio = "aspect-[4/5]",
  sway = false,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  className?: string;
  sizes?: string;
  rotate?: number;
  ratio?: string;
  sway?: boolean;
}) {
  return (
    <figure
      className={`relative bg-white p-2.5 pb-9 shadow-[0_26px_50px_-24px_rgba(7,29,73,0.55)] ring-1 ring-black/5 ${sway ? "adx-anim-sway" : ""} ${className}`}
      style={
        {
          "--adx-rot": `${rotate}deg`,
          transform: sway ? undefined : `rotate(${rotate}deg)`,
        } as CSSProperties
      }
    >
      <div className={`relative ${ratio} w-full overflow-hidden bg-white`}>
        <Image src={src} alt={alt} fill sizes={sizes} unoptimized className="object-cover" />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
      </div>
      {caption ? (
        <figcaption
          className={`${caveat.className} mt-2 px-1 text-center text-[18px] leading-tight text-[#071D49]/85`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* El yazısı not                                                       */
/* ------------------------------------------------------------------ */
export function HandNote({
  children,
  className = "",
  rotate = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`${caveat.className} inline-block text-[#071D49] ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Sarı numaralı rozet                                                 */
/* ------------------------------------------------------------------ */
export function NumberBadge({
  n,
  className = "",
  size = 38,
}: {
  n: number | string;
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#F5C518] font-[family-name:var(--font-montserrat)] font-extrabold text-[#071D49] shadow-[0_8px_18px_-6px_rgba(7,29,73,0.55)] ring-[3px] ring-white ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {n}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* El çizimi doodle ok                                                 */
/* ------------------------------------------------------------------ */
export function DoodleArrow({
  className = "",
  variant = "curve",
  color = NAVY,
}: {
  className?: string;
  variant?: "curve" | "loop" | "straight";
  color?: string;
}) {
  const paths = {
    curve: "M6 14 C 34 4, 70 6, 96 30",
    loop: "M8 8 C 50 -6, 96 10, 70 36 C 56 48, 40 40, 50 28",
    straight: "M4 20 C 30 16, 60 22, 92 16",
  } as const;
  const heads = {
    curve: "M96 30 l-13 -3 M96 30 l-3 -13",
    loop: "M50 28 l-11 -2 M50 28 l2 -11",
    straight: "M92 16 l-12 -4 M92 16 l-3 -12",
  } as const;
  return (
    <svg
      viewBox="0 0 104 48"
      fill="none"
      aria-hidden
      className={className}
      style={{ overflow: "visible" }}
    >
      <path
        d={paths[variant]}
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={heads[variant]}
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Sertifika mührü (starburst seal)                                    */
/* ------------------------------------------------------------------ */
export function CertSticker({
  label,
  sub,
  tone = "yellow",
  className = "",
  rotate = 0,
  size = 96,
}: {
  label: string;
  sub?: string;
  tone?: "yellow" | "navy" | "white";
  className?: string;
  rotate?: number;
  size?: number;
}) {
  const fill = tone === "yellow" ? YELLOW : tone === "navy" ? NAVY : "#ffffff";
  const ink = tone === "navy" ? "#F5C518" : NAVY;
  const points = Array.from({ length: 24 })
    .map((_, i) => {
      const a = (i * (360 / 24) * Math.PI) / 180;
      const r = i % 2 === 0 ? 50 : 44;
      return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
    })
    .join(" ");
  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
      aria-hidden
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_10px_18px_rgba(7,29,73,0.35)]"
      >
        <polygon points={points} fill={fill} stroke={ink} strokeWidth={1.4} strokeOpacity={0.25} />
        <circle cx="50" cy="50" r="38" fill="none" stroke={ink} strokeWidth={1} strokeDasharray="2 3" strokeOpacity={0.55} />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span
          className="font-[family-name:var(--font-montserrat)] font-extrabold tracking-tight"
          style={{ color: ink, fontSize: size * 0.2 }}
        >
          {label}
        </span>
        {sub ? (
          <span
            className="mt-1 font-semibold uppercase tracking-[0.18em]"
            style={{ color: ink, fontSize: size * 0.085, opacity: 0.8 }}
          >
            {sub}
          </span>
        ) : null}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Küçük yıldız / pin doodle'ları                                      */
/* ------------------------------------------------------------------ */
export function Sparkle({ className = "", color = YELLOW }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 2c.7 4.6 2.7 6.6 7.3 7.3-4.6.7-6.6 2.7-7.3 7.3-.7-4.6-2.7-6.6-7.3-7.3C9.3 8.6 11.3 6.6 12 2Z"
        fill={color}
      />
    </svg>
  );
}

export function Pin({ className = "", color = "#D64541" }: { className?: string; color?: string }) {
  return (
    <span className={`relative inline-block ${className}`} aria-hidden>
      <span
        className="block h-4 w-4 rounded-full shadow-[0_4px_8px_rgba(7,29,73,0.4)]"
        style={{ background: `radial-gradient(circle at 32% 30%, #fff8, ${color})` }}
      />
    </span>
  );
}
