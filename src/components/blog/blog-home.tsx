import Image from "next/image";
import Link from "next/link";
import {
  caveat,
  playfair,
  NAVY,
  YELLOW,
  Tape,
  Polaroid,
  HandNote,
  CertSticker,
  Sparkle,
  StickerProduct,
  DoodleArrow,
} from "@/components/blog/editorial-kit";
import { PostGrid } from "@/components/blog/post-grid";
import { formatDate, getCategoryLabel, type BlogCard } from "@/lib/blog-shared";
import { localizeHref, type Locale } from "@/i18n/config";

const homeText = {
  tr: {
    mastheadTag: "Endüstriyel Elektrik · Saha Notları",
    posts: (n: number) => `${n} Yazı`,
    eyebrow: "Mühendislik Günlüğü",
    titleA: "Sahadan",
    titleAEm: "notlar",
    titleB: "ürünlerden",
    titleBEm: "dersler",
    intro:
      "Exproof ekipman, kablo rakoru, EMT ve spiral boru, gemi malzemeleri ve kablo kanallarına dair teknik rehberler — Adanex mühendislik ekibinin saha defterinden.",
    newest: "en yeni yazı",
    min: "dk",
    newBadge: "YENİ",
    highlights: "Öne çıkanlar",
    editorPicks: "editörden seçmeler ✦",
    allPosts: "Tüm Yazılar",
    archive: "Blog arşivi",
  },
  en: {
    mastheadTag: "Industrial Electrical · Field Notes",
    posts: (n: number) => `${n} Articles`,
    eyebrow: "Engineering Journal",
    titleA: "Notes from",
    titleAEm: "the field",
    titleB: "lessons from",
    titleBEm: "products",
    intro:
      "Technical guides on ex-proof equipment, cable glands, EMT and flexible conduit, marine materials and cable chains — from the Adanex engineering team's field notebook.",
    newest: "newest article",
    min: "min",
    newBadge: "NEW",
    highlights: "Highlights",
    editorPicks: "editor's picks ✦",
    allPosts: "All Articles",
    archive: "Blog archive",
  },
} as const;

/* Yüzen kıvılcımlar — hero HUD efektleri için konum/süre. */
const HERO_SPARKS = [
  { left: "12%", top: "72%", d: "0s", dur: "7s", s: 4 },
  { left: "23%", top: "84%", d: "1.2s", dur: "8s", s: 3 },
  { left: "41%", top: "76%", d: "2.1s", dur: "6.5s", s: 5 },
  { left: "61%", top: "62%", d: "0.6s", dur: "8.5s", s: 3 },
  { left: "73%", top: "82%", d: "3s", dur: "7s", s: 4 },
  { left: "88%", top: "56%", d: "1.8s", dur: "9s", s: 3 },
] as const;

/* Hero sinematik / HUD efekt katmanı. */
function HeroFx() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      {/* yumuşak glow küreleri */}
      <div className="adx-anim-float-slow absolute -left-20 top-8 h-72 w-72 rounded-full bg-[#F5C518]/10 blur-3xl" />
      <div className="adx-anim-float-soft absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-[#01ACD3]/12 blur-3xl" />

      {/* yatay tarama çizgileri */}
      <div className="absolute inset-x-0 top-[16%] h-px bg-gradient-to-r from-transparent via-[#F5C518]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-[18%] h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* köşe köşebentleri */}
      <span className="absolute left-5 top-20 h-6 w-6 border-l-2 border-t-2 border-[#F5C518]/40" />
      <span className="absolute right-5 bottom-16 h-6 w-6 border-b-2 border-r-2 border-[#01ACD3]/45" />

      {/* HUD mono etiketler */}
      <span className="absolute left-6 bottom-9 hidden font-mono text-[10px] tracking-[0.28em] text-[#F5C518]/45 md:block">
        FIG. // ADANEX JOURNAL
      </span>
      <span className="absolute right-6 top-28 hidden font-mono text-[10px] tracking-[0.28em] text-white/25 lg:block">
        LAT 40.77° · LON 29.92°
      </span>

      {/* yüzen kıvılcımlar */}
      {HERO_SPARKS.map((p, i) => (
        <span
          key={i}
          className="adx-anim-particle absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.s,
            height: p.s,
            background: "#F5C518",
            animationDelay: p.d,
            animationDuration: p.dur,
            boxShadow: "0 0 10px 3px rgba(245,197,24,0.6)",
          }}
        />
      ))}
    </div>
  );
}

/* ================================================================== */
/* Dergi künyesi (masthead) + öne çıkan en yeni yazı                   */
/* ================================================================== */
function BlogMasthead({ featured, total, locale }: { featured: BlogCard; total: number; locale: Locale }) {
  const t = homeText[locale];
  return (
    <header className="relative overflow-hidden bg-[#071D49]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image src="/about-refinery.jpg" alt="" fill priority unoptimized sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,#071D49_0%,rgba(7,29,73,0.92)_45%,rgba(7,29,73,0.72)_100%)]" />
        <div
          className="adx-anim-grid absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,197,24,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 70% 80% at 35% 35%, #000 20%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 35% 35%, #000 20%, transparent 80%)",
          }}
        />
      </div>

      <HeroFx />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-18 sm:px-6 sm:pt-20 lg:px-8">
        {/* künye şeridi */}
        <div className="flex items-center justify-between border-b border-white/15 pb-3.5 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
          <span className="text-[#F5C518]">Adanex Journal</span>
          <span className="hidden sm:inline">{t.mastheadTag}</span>
          <span>{t.posts(total)}</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 py-3 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-5">
          {/* sol — başlık */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C518]/40 bg-[#F5C518]/10 px-3.5 py-1.5 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C518]">
              <Sparkle className="h-3.5 w-3.5" />
              {t.eyebrow}
            </span>
            <h1 className={`${playfair.className} mt-6 text-[clamp(2.6rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.01em] text-white`}>
              {t.titleA}{" "}
              <span className="italic text-[#F5C518]">{t.titleAEm}</span>,
              <br />
              {t.titleB}{" "}
              <span className="relative inline-block">
                {t.titleBEm}
                <svg viewBox="0 0 220 16" className="absolute -bottom-2 left-0 w-full" fill="none" aria-hidden>
                  <path d="M4 10 C 60 3, 160 3, 216 8" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              .
            </h1>
            <p className="mt-7 max-w-lg text-[16px] leading-relaxed text-white/75">
              {t.intro}
            </p>
          </div>

          {/* sağ — en yeni yazı polaroid + ürün çıkartmaları */}
          <div className="relative mx-auto w-full max-w-sm">
            {/* el yazısı not — fotoğrafın sağ köşesi */}
            <div className="absolute -top-8 -right-4 z-40 flex items-end gap-1">
              <HandNote
                rotate={4}
                className="text-[27px] font-semibold leading-none text-[#F5C518] [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]"
              >
                {t.newest}
              </HandNote>
              <DoodleArrow variant="curve" color={YELLOW} className="h-10 w-14 -scale-x-100 translate-y-1" />
            </div>

            {/* ürün çıkartması — sağ kenar üst */}
            <div className="absolute right-0 top-[32%] z-30 h-16 w-16 -translate-y-1/2 translate-x-1/2 sm:h-20 sm:w-20">
              <StickerProduct src="/products/exproof/exproof-led-projektor-zone-2.png" alt="Exproof aydınlatma" className="h-full w-full" sizes="90px" rotate={11} float />
            </div>

            <Link href={localizeHref(`/blog/${featured.slug}`, locale)} className="group relative z-10 block">
              <Polaroid
                src={featured.heroImage || "/about-hero.png"}
                alt={featured.title}
                rotate={3}
                sizes="420px"
                ratio="aspect-[5/4]"
                className="w-full"
                caption={
                  <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-widest text-[#071D49]/55">
                    {getCategoryLabel(featured.category, locale)} · {featured.readingMinutes} {t.min}
                  </span>
                }
              />
              <div className="absolute inset-x-5 -bottom-4 z-20 -rotate-3 rounded-lg bg-white/95 p-3 shadow-[0_18px_40px_-18px_rgba(7,29,73,0.6)] backdrop-blur-sm transition group-hover:-translate-y-0.5">
                <p className="font-[family-name:var(--font-montserrat)] text-[13.5px] font-bold leading-snug text-[#071D49] line-clamp-2">
                  {featured.title}
                </p>
              </div>
            </Link>

            <Tape rotate={42} tone="amber" className="-top-2 left-5 z-30 !w-20" />
            <CertSticker label={t.newBadge} tone="yellow" size={56} rotate={-12} className="absolute bottom-0 left-[40%] z-30" />

            {/* ürün çıkartması — sol kenar üst */}
            <div className="absolute left-0 top-[32%] z-30 h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-20 sm:w-20">
              <StickerProduct src="/products/gemi/emc-ip68-pirinc-kablo-rakor-nikel.png" alt="Kablo rakoru" className="h-full w-full" sizes="90px" rotate={-13} float />
            </div>
            {/* ürün çıkartması — sağ kenar alt */}
            <div className="absolute right-0 top-[70%] z-30 h-16 w-16 -translate-y-1/2 translate-x-1/2 sm:h-20 sm:w-20">
              <StickerProduct src="/products/exproof/exproof-buat-kutusu.png" alt="Exproof buat kutusu" className="h-full w-full" sizes="90px" rotate={9} float />
            </div>
            {/* ürün çıkartması — üst kenar (orta) */}
            <div className="absolute left-1/2 top-0 z-30 h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-20 sm:w-20">
              <StickerProduct src="/products/fan/albatrox-ex-c-hucreli-aksiyal-fan.png" alt="Exproof fan" className="h-full w-full" sizes="90px" rotate={-12} float />
            </div>
            {/* ürün çıkartması — sol kenar alt */}
            <div className="absolute left-0 top-[70%] z-30 h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:h-20 sm:w-20">
              <StickerProduct src="/products/spiral/celik-spiral-boru.png" alt="Spiral boru" className="h-full w-full" sizes="90px" rotate={10} float />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 h-6 w-full" style={{ background: NAVY }} aria-hidden>
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="absolute bottom-0 h-6 w-full" fill="#FBFAF6">
          <path d="M0 24 L0 10 Q 60 2 120 10 T 240 10 T 360 8 T 480 12 T 600 8 T 720 12 T 840 8 T 960 12 T 1080 8 T 1200 10 L1200 24 Z" />
        </svg>
      </div>
    </header>
  );
}

/* ================================================================== */
/* Öne çıkanlar — sonraki 3 yazı, editöryel kartlar                    */
/* ================================================================== */
function HighlightRow({ posts, locale }: { posts: BlogCard[]; locale: Locale }) {
  const t = homeText[locale];
  if (posts.length === 0) return null;
  return (
    <section className="adx-cv relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex items-end justify-between">
          <h2 className={`${playfair.className} text-[clamp(1.6rem,3.6vw,2.4rem)] font-bold text-[#071D49]`}>
            {t.highlights}
          </h2>
          <HandNote rotate={-3} className="text-[19px] text-[#071D49]/55">{t.editorPicks}</HandNote>
        </div>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={localizeHref(`/blog/${p.slug}`, locale)}
              className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#071D49]/10 bg-white shadow-[0_24px_50px_-30px_rgba(7,29,73,0.5)] transition duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                <Image src={p.heroImage || "/about-hero.png"} alt={p.title} fill unoptimized sizes="(min-width:768px) 380px, 90vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                <span className="absolute left-3 top-3 rounded-full bg-[#071D49]/92 px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5C518]">
                  {getCategoryLabel(p.category, locale)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-medium uppercase tracking-[0.1em] text-[#071D49]/45">
                  {formatDate(p.date, locale)}
                </span>
                <h3 className={`${playfair.className} mt-2 text-[19px] font-bold leading-snug text-[#071D49] line-clamp-2`}>
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5a6675] line-clamp-2">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Blog anasayfası                                                     */
/* ================================================================== */
export function BlogHome({ cards, locale = "tr" }: { cards: BlogCard[]; locale?: Locale }) {
  const t = homeText[locale];
  const featured = cards[0];
  const highlights = cards.slice(1, 4);

  return (
    <div className={`adx-paper ${caveat.variable} ${playfair.variable}`}>
      {featured ? <BlogMasthead featured={featured} total={cards.length} locale={locale} /> : null}
      <HighlightRow posts={highlights} locale={locale} />

      <section className="adx-cv relative py-16 sm:py-20" aria-labelledby="archive-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start gap-3">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-px w-8" style={{ backgroundColor: YELLOW }} />
              <span className="rounded-full bg-[#F5C518] px-3 py-1 font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.22em] text-[#071D49]">
                {t.allPosts}
              </span>
            </span>
            <h2 id="archive-heading" className={`${playfair.className} text-[clamp(2rem,4.6vw,3.2rem)] font-bold leading-[1.05] text-[#071D49]`}>
              {t.archive}
            </h2>
          </div>
          <PostGrid posts={cards} locale={locale} />
        </div>
      </section>
    </div>
  );
}
