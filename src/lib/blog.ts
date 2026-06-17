import fs from "node:fs";
import path from "node:path";
import type { BlogCard, BlogPost } from "@/lib/blog-shared";
import type { Locale } from "@/i18n/config";

export type { BlogBlock, BlogPost, BlogCard } from "@/lib/blog-shared";
export {
  BLOG_CATEGORIES,
  CATEGORY_META,
  formatDateTR,
  formatDateEN,
  formatDate,
  getCategoryLabel,
} from "@/lib/blog-shared";

const DIR = path.join(process.cwd(), "src", "content", "blog");
const EN_DIR = path.join(DIR, "en");

const cache: Partial<Record<Locale, BlogPost[]>> = {};

function loadAll(locale: Locale = "tr"): BlogPost[] {
  if (cache[locale]) return cache[locale]!;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".json"));
  const posts = files.map((f) => {
    const tr = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as BlogPost;
    if (locale === "en") {
      const enPath = path.join(EN_DIR, f);
      if (fs.existsSync(enPath)) {
        // EN çeviri varsa onu kullan; eksik alanlar için TR'ye geri dön.
        return { ...tr, ...(JSON.parse(fs.readFileSync(enPath, "utf8")) as Partial<BlogPost>) };
      }
    }
    return tr;
  });
  posts.sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title, "tr"),
  );
  cache[locale] = posts;
  return posts;
}

export function getAllPosts(locale: Locale = "tr"): BlogPost[] {
  return loadAll(locale);
}

function toCard(p: BlogPost): BlogCard {
  return {
    slug: p.slug,
    title: p.title,
    date: p.date,
    category: p.category,
    excerpt: p.excerpt,
    readingMinutes: p.readingMinutes,
    heroImage: p.heroImage,
  };
}

export function getCards(locale: Locale = "tr"): BlogCard[] {
  return loadAll(locale).map(toCard);
}

export function getPostSlugs(): string[] {
  return loadAll("tr").map((p) => p.slug);
}

export function getPost(slug: string, locale: Locale = "tr"): BlogPost | null {
  return loadAll(locale).find((p) => p.slug === slug) ?? null;
}

/** Aynı kategoriden başlayıp diğerleriyle tamamlanan ilgili yazılar. */
export function getRelatedCards(slug: string, limit = 3, locale: Locale = "tr"): BlogCard[] {
  const all = loadAll(locale);
  const current = all.find((p) => p.slug === slug);
  if (!current) return [];
  const same = all.filter((p) => p.slug !== slug && p.category === current.category);
  const others = all.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...same, ...others].slice(0, limit).map(toCard);
}
