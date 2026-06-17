"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { caveat, Tape } from "@/components/blog/editorial-kit";
import {
  BLOG_CATEGORIES,
  CATEGORY_META,
  formatDate,
  getCategoryLabel,
  type BlogCard,
} from "@/lib/blog-shared";
import { localizeHref, type Locale } from "@/i18n/config";

const TONES = ["amber", "paper"] as const;

const gridText = {
  tr: { all: "Tümü", min: "dk", showing: (n: number) => `${n} yazı gösteriliyor ↓` },
  en: { all: "All", min: "min", showing: (n: number) => `Showing ${n} articles ↓` },
} as const;

function PostCard({ post, i, locale }: { post: BlogCard; i: number; locale: Locale }) {
  const meta = CATEGORY_META[post.category];
  const t = gridText[locale];
  return (
    <Link
      href={localizeHref(`/blog/${post.slug}`, locale)}
      className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[#071D49]/10 bg-white shadow-[0_22px_48px_-30px_rgba(7,29,73,0.5)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_64px_-30px_rgba(7,29,73,0.55)]"
    >
      <Tape
        rotate={-10}
        tone={TONES[i % 2]}
        className="left-6 top-[-10px] z-20 !h-5 !w-20"
      />
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
        {post.heroImage ? (
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            unoptimized
            sizes="(min-width:1024px) 360px, (min-width:640px) 45vw, 90vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[#071D49] text-[#F5C518]">
            <span className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold">
              {meta?.short ?? "ADX"}
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[#071D49]/92 px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5C518] backdrop-blur-sm">
          {getCategoryLabel(post.category, locale)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-[family-name:var(--font-montserrat)] text-[15px] font-bold leading-snug tracking-tight text-[#071D49] line-clamp-2 transition group-hover:text-[#0a2a6b]">
          {post.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-[#5a6675] line-clamp-2">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-[#071D49]/8 pt-3">
          <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-medium uppercase tracking-[0.1em] text-[#071D49]/45">
            {formatDate(post.date, locale)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#071D49]/55">
            {post.readingMinutes} {t.min}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function PostGrid({ posts, locale = "tr" }: { posts: BlogCard[]; locale?: Locale }) {
  const t = gridText[locale];
  // "Tümü" kanonik anahtar olarak kalır; etiketi locale'e göre gösterilir.
  const [active, setActive] = useState<string>("Tümü");

  const counts = useMemo(() => {
    const map: Record<string, number> = { Tümü: posts.length };
    for (const c of BLOG_CATEGORIES) map[c] = posts.filter((p) => p.category === c).length;
    return map;
  }, [posts]);

  const filtered = useMemo(
    () => (active === "Tümü" ? posts : posts.filter((p) => p.category === active)),
    [posts, active],
  );

  const chips = ["Tümü", ...BLOG_CATEGORIES].filter((c) => (counts[c] ?? 0) > 0 || c === "Tümü");

  return (
    <div>
      {/* kategori filtreleri */}
      <div className="mb-10 flex flex-wrap items-center gap-2.5">
        {chips.map((c) => {
          const on = active === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-[family-name:var(--font-montserrat)] text-[12px] font-semibold tracking-tight transition ${
                on
                  ? "border-[#071D49] bg-[#071D49] text-white shadow-[0_10px_24px_-12px_rgba(7,29,73,0.6)]"
                  : "border-[#071D49]/15 bg-white text-[#071D49]/70 hover:border-[#071D49]/35 hover:text-[#071D49]"
              }`}
            >
              {c === "Tümü" ? t.all : getCategoryLabel(c, locale)}
              <span
                className={`rounded-full px-1.5 text-[10px] font-bold ${
                  on ? "bg-[#F5C518] text-[#071D49]" : "bg-[#071D49]/8 text-[#071D49]/55"
                }`}
              >
                {counts[c]}
              </span>
            </button>
          );
        })}
      </div>

      <p className={`${caveat.className} mb-6 text-[20px] text-[#071D49]/55`}>
        {t.showing(filtered.length)}
      </p>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <PostCard key={p.slug} post={p} i={i} locale={locale} />
        ))}
      </div>
    </div>
  );
}
