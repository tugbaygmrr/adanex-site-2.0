import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleView } from "@/components/blog/article-view";
import { getPost, getPostSlugs, getRelatedCards } from "@/lib/blog";

type Params = { slug: string };

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug, "en");
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: post.heroImage ? [post.heroImage] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug, "en");
  if (!post) notFound();
  const related = getRelatedCards(slug, 3, "en");

  return (
    <div className="flex min-h-dvh flex-col bg-[#FBFAF6]">
      <SiteHeader />
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <ArticleView post={post} related={related} locale="en" />
      </main>
      <SiteFooter />
    </div>
  );
}
