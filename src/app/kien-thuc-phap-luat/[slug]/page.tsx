import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, User } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ArticleCard } from "@/components/news/article-card";
import { RichText } from "@/components/ui/rich-text";
import { ArticleComments } from "@/components/comments/article-comments";
import { JsonLd } from "@/components/seo/json-ld";
import { articleLd, breadcrumbLd } from "@/lib/structured-data";
import { getArticle, getArticles } from "@/lib/queries";
import { categoryLabels } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  const path = `/kien-thuc-phap-luat/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: path,
      languages: {
        "vi-VN": path,
        en: `/en/kien-thuc-phap-luat/${article.slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: path,
      publishedTime: article.published_at,
      authors: [article.author],
      ...(article.image ? { images: [{ url: article.image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      ...(article.image ? { images: [article.image] } : {}),
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([getArticle(slug), getArticles()]);
  if (!article) notFound();

  // Ưu tiên bài CÙNG CHUYÊN MỤC; nếu chuyên mục có ít bài thì bổ sung thêm
  // các bài mới nhất ở chuyên mục khác để mục này luôn gợi ý đủ bài cho độc giả.
  const sameCategory = allArticles.filter(
    (a) => a.slug !== article.slug && a.category === article.category,
  );
  const otherArticles = allArticles.filter(
    (a) => a.slug !== article.slug && a.category !== article.category,
  );
  const related = [...sameCategory, ...otherArticles].slice(0, 3);
  const hasSameCategory = sameCategory.length > 0;

  return (
    <>
      <JsonLd data={articleLd(article)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Trang chủ", path: "/" },
          { name: "Kiến thức pháp luật", path: "/kien-thuc-phap-luat" },
          { name: article.title, path: `/kien-thuc-phap-luat/${article.slug}` },
        ])}
      />
      <PageHero
        eyebrow={categoryLabels[article.category]}
        title={article.title}
        breadcrumb={article.title}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-4 text-xs text-ink/50">
              <Badge tone="primary">{categoryLabels[article.category]}</Badge>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {article.author}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {formatDate(article.published_at)}
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-ink/80 text-justify">
              {article.excerpt}
            </p>

            {article.image ? (
              <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 768px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            ) : null}

            {/* Nội dung bài viết: xem components/ui/rich-text.tsx để biết cú
                pháp (tiêu đề "## ", danh sách "- ", ảnh "![alt](src =WxH)"). */}
            <div className="prose-legal mt-6 border-t border-ink/10 pt-6 text-base">
              <RichText content={article.content} />
            </div>

            <div className="mt-10 rounded-2xl border border-ink/10 bg-primary-dark/[0.03] p-6 text-sm leading-relaxed text-ink/60">
              <strong className="text-ink">Lưu ý:</strong> Nội dung bài viết chỉ mang tính
              chất tham khảo, không thay thế cho ý kiến tư vấn pháp lý chính thức. Vui lòng
              liên hệ với luật sư của chúng tôi để được tư vấn cụ thể cho từng trường hợp.
            </div>

            <Link
              href="/kien-thuc-phap-luat"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-dark hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại danh sách bài viết
            </Link>
          </div>

          <ArticleComments slug={article.slug} lang="vi" />

          {related.length > 0 ? (
            <div className="mx-auto mt-16 max-w-5xl border-t border-ink/10 pt-12">
              <h2 className="text-xl font-bold text-ink">
                {hasSameCategory ? "Bài viết cùng chuyên mục" : "Bài viết liên quan"}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((a, index) => (
                  <ArticleCard key={a.slug} article={a} index={index} />
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
