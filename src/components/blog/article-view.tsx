import Image from "next/image";
import Link from "next/link";
import {
  caveat,
  playfair,
  NAVY,
  YELLOW,
  Tape,
  HandNote,
  CertSticker,
  Sparkle,
} from "@/components/blog/editorial-kit";
import {
  CATEGORY_META,
  formatDate,
  getCategoryLabel,
  type BlogBlock,
  type BlogCard,
  type BlogPost,
} from "@/lib/blog-shared";
import { localizeHref, type Locale } from "@/i18n/config";

const articleText = {
  tr: {
    related: "İlgili yazılar",
    keepReading: "okumaya devam et →",
    author: "Adanex Mühendislik",
    min: "dk okuma",
    ctaEyebrow: "bu konuda ürün mü arıyorsunuz?",
    ctaTitle: (cat: string) => `${cat} çözümlerini inceleyin`,
    ctaProducts: "Ürünleri gör",
    ctaQuote: "Teklif alın",
    backAll: "Tüm yazılara dön",
  },
  en: {
    related: "Related articles",
    keepReading: "keep reading →",
    author: "Adanex Engineering",
    min: "min read",
    ctaEyebrow: "looking for products on this topic?",
    ctaTitle: (cat: string) => `Explore ${cat} solutions`,
    ctaProducts: "View products",
    ctaQuote: "Get a quote",
    backAll: "Back to all articles",
  },
} as const;

/* ---- gövde blokları → editöryel tipografi ---- */
function Blocks({ blocks }: { blocks: BlogBlock[] }) {
  const firstParagraphIndex = blocks.findIndex((b) => b.type === "p");
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h2
              key={i}
              className={`${playfair.className} mt-12 mb-4 scroll-mt-24 text-[clamp(1.5rem,3vw,2.05rem)] font-bold leading-[1.15] text-[#071D49]`}
            >
              <span className="mr-2 inline-block h-5 w-1.5 translate-y-0.5 rounded-full align-middle" style={{ background: YELLOW }} />
              {b.text}
            </h2>
          );
        }
        if (b.type === "h3") {
          return (
            <h3 key={i} className="mt-8 mb-3 font-[family-name:var(--font-montserrat)] text-[18px] font-bold tracking-tight text-[#071D49]">
              {b.text}
            </h3>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={i} className="mt-5 space-y-2.5">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-3 text-[16.5px] leading-[1.7] text-[#3b4654]">
                  <svg viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="mt-1.5 h-4 w-4 shrink-0">
                    <path d="m5 12.5 4.2 4.2L19 7" />
                  </svg>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === "quote") {
          return (
            <blockquote key={i} className="relative my-8 rounded-r-xl border-l-[3px] border-[#F5C518] bg-[#F4F2EB] py-5 pl-6 pr-5">
              <p className={`${playfair.className} text-[19px] italic leading-relaxed text-[#071D49]`}>{b.text}</p>
            </blockquote>
          );
        }
        // paragraph
        const dropCap = i === firstParagraphIndex;
        return (
          <p key={i} className="mt-5 text-[17px] leading-[1.85] text-[#3b4654]">
            {dropCap ? (
              <span className={`${playfair.className} float-left mr-3 mt-1.5 text-[58px] font-bold leading-[0.7] text-[#071D49]`}>
                {b.text.charAt(0)}
              </span>
            ) : null}
            {dropCap ? b.text.slice(1) : b.text}
          </p>
        );
      })}
    </>
  );
}

function RelatedRow({ posts, locale }: { posts: BlogCard[]; locale: Locale }) {
  const t = articleText[locale];
  if (posts.length === 0) return null;
  return (
    <section className="adx-cv relative bg-[#F4F2EB] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex items-end justify-between">
          <h2 className={`${playfair.className} text-[clamp(1.6rem,3.6vw,2.4rem)] font-bold text-[#071D49]`}>
            {t.related}
          </h2>
          <HandNote rotate={-3} className="text-[19px] text-[#071D49]/55">{t.keepReading}</HandNote>
        </div>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {posts.map((p, i) => (
            <Link
              key={p.slug}
              href={localizeHref(`/blog/${p.slug}`, locale)}
              className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#071D49]/10 bg-white shadow-[0_22px_48px_-30px_rgba(7,29,73,0.5)] transition duration-300 hover:-translate-y-1.5"
            >
              <Tape rotate={-10} tone={i % 2 ? "amber" : "paper"} className="left-6 top-[-10px] z-20 !h-5 !w-20" />
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                <Image src={p.heroImage || "/about-hero.png"} alt={p.title} fill unoptimized sizes="(min-width:768px) 380px, 90vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                <span className="absolute left-3 top-3 rounded-full bg-[#071D49]/92 px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5C518]">
                  {getCategoryLabel(p.category, locale)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold leading-snug tracking-tight text-[#071D49] line-clamp-2">{p.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#5a6675] line-clamp-2">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArticleView({
  post,
  related,
  locale = "tr",
}: {
  post: BlogPost;
  related: BlogCard[];
  locale?: Locale;
}) {
  const meta = CATEGORY_META[post.category];
  const t = articleText[locale];
  const categoryLabel = getCategoryLabel(post.category, locale);
  return (
    <article className={`adx-paper ${caveat.variable} ${playfair.variable}`}>
      {/* ---- makale hero ---- */}
      <header className="relative overflow-hidden bg-[#071D49]">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {post.heroImage ? (
            <Image src={post.heroImage} alt="" fill priority unoptimized sizes="100vw" className="object-cover opacity-25" />
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(110deg,#071D49_0%,rgba(7,29,73,0.93)_50%,rgba(7,29,73,0.78)_100%)]" />
          <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(245,197,24,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,0.6) 1px, transparent 1px)",
              backgroundSize: "46px 46px",
              maskImage: "radial-gradient(ellipse 70% 80% at 30% 30%, #000 20%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 30% 30%, #000 20%, transparent 80%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pt-28">
          <nav className="flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
            <Link href={localizeHref("/blog", locale)} className="transition hover:text-white">Journal</Link>
            <span aria-hidden>/</span>
            <span className="text-[#F5C518]">{categoryLabel}</span>
          </nav>

          <h1 className={`${playfair.className} mt-6 text-[clamp(2rem,5.2vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.01em] text-white`}>
            {post.title}
          </h1>

          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-white/75">{post.excerpt}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-[family-name:var(--font-montserrat)] text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">
            <span className="text-white/85">{t.author}</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{formatDate(post.date, locale)}</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{post.readingMinutes} {t.min}</span>
          </div>
        </div>

        <div className="relative z-10 h-6 w-full" style={{ background: NAVY }} aria-hidden>
          <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="absolute bottom-0 h-6 w-full" fill="#FBFAF6">
            <path d="M0 24 L0 10 Q 60 2 120 10 T 240 10 T 360 8 T 480 12 T 600 8 T 720 12 T 840 8 T 960 12 T 1080 8 T 1200 10 L1200 24 Z" />
          </svg>
        </div>
      </header>

      {/* ---- gövde ---- */}
      <div className="relative mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
        <Sparkle className="absolute -left-2 top-10 hidden h-6 w-6 lg:block" />
        <Blocks blocks={post.blocks} />

        {/* yazı sonu — ürün CTA kartı */}
        <div className="relative mt-14 overflow-hidden rounded-[18px] border border-[#071D49]/12 bg-[#071D49] p-7 sm:p-9">
          <Tape rotate={-6} className="left-10 top-[-10px] !w-28" />
          <CertSticker label={meta?.short ?? "ADX"} tone="yellow" size={70} rotate={10} className="absolute -right-2 -top-2 hidden sm:block" />
          <p className={`${caveat.className} text-[24px] text-[#F5C518]`}>{t.ctaEyebrow}</p>
          <h3 className={`${playfair.className} mt-1 text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight text-white`}>
            {t.ctaTitle(categoryLabel)}
          </h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {meta?.productHref ? (
              <Link href={localizeHref(meta.productHref, locale)} className="inline-flex h-12 items-center justify-center rounded-full bg-[#F5C518] px-7 text-[14px] font-bold text-[#071D49] transition hover:brightness-105 active:scale-[0.98]">
                {t.ctaProducts}
              </Link>
            ) : null}
            <a href={localizeHref("/iletisim", locale)} className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-7 text-[14px] font-semibold text-white transition hover:border-white/45 hover:bg-white/12 active:scale-[0.98]">
              {t.ctaQuote}
            </a>
          </div>
        </div>

        <div className="mt-10">
          <Link href={localizeHref("/blog", locale)} className="inline-flex items-center gap-2 font-[family-name:var(--font-montserrat)] text-[13px] font-semibold uppercase tracking-[0.14em] text-[#071D49]/60 transition hover:text-[#071D49]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            {t.backAll}
          </Link>
        </div>
      </div>

      <RelatedRow posts={related} locale={locale} />
    </article>
  );
}
