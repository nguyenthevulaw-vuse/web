import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ArticleCard } from "@/components/news/article-card";
import { getArticles } from "@/lib/queries";
import { localizeArticles } from "@/lib/data-en-articles";
import { categoryLabelsEn } from "@/lib/data-en";
import { type Article, type ArticleCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Legal Knowledge",
  description:
    "Legal news and useful insights for our clients and the community, written by our lawyers.",
  alternates: {
    canonical: "/en/kien-thuc-phap-luat",
    languages: { "vi-VN": "/kien-thuc-phap-luat", en: "/en/kien-thuc-phap-luat" },
  },
  openGraph: { url: "/en/kien-thuc-phap-luat" },
};

export default async function NewsListPageEn({
  searchParams,
}: {
  searchParams: Promise<{ danh_muc?: string }>;
}) {
  const { danh_muc } = await searchParams;
  const articles = localizeArticles(await getArticles(), "en");

  const categories = Object.keys(categoryLabelsEn).filter(
    (key) => key !== "chung",
  ) as ArticleCategory[];

  const filtered = danh_muc ? articles.filter((a) => a.category === danh_muc) : articles;

  const topics = categories
    .map((cat) => {
      const items = articles.filter((a) => a.category === cat);
      return items.length > 0 ? { category: cat, latest: items[0], count: items.length } : null;
    })
    .filter((topic): topic is { category: ArticleCategory; latest: Article; count: number } =>
      topic !== null,
    );

  return (
    <>
      <PageHero
        eyebrow="Legal insights"
        title="Legal Knowledge"
        description="Legal articles written by our lawyers to help clients understand their rights and the relevant regulations."
        breadcrumb="Legal Knowledge"
        lang="en"
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/en/kien-thuc-phap-luat"
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                !danh_muc ? "bg-primary text-white" : "bg-ink/5 text-ink/70 hover:bg-ink/10",
              )}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/en/kien-thuc-phap-luat?danh_muc=${cat}`}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  danh_muc === cat
                    ? "bg-primary text-white"
                    : "bg-ink/5 text-ink/70 hover:bg-ink/10",
                )}
              >
                {categoryLabelsEn[cat]}
              </Link>
            ))}
          </div>

          {!danh_muc ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic, index) => (
                <ArticleCard
                  key={topic.category}
                  article={topic.latest}
                  index={index}
                  lang="en"
                  href={
                    topic.count > 1
                      ? `/en/kien-thuc-phap-luat?danh_muc=${topic.category}`
                      : undefined
                  }
                  articleCount={topic.count}
                />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article, index) => (
                <ArticleCard key={article.slug} article={article} index={index} lang="en" />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-sm text-ink/60">No articles in this category yet.</p>
          )}
        </Container>
      </section>
    </>
  );
}
