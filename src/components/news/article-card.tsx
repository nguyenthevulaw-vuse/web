import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/lib/types";
import { categoryLabels } from "@/lib/types";
import { categoryLabelsEn } from "@/lib/data-en";
import { type Lang, localizedHref } from "@/lib/i18n";
import { cn, formatDate } from "@/lib/utils";

// Nền ảnh minh hoạ đổi màu lần lượt cam - xanh lá - xanh dương theo vị trí
// thẻ trong danh sách để tạo điểm nhấn đa sắc thay vì một màu cố định — chỉ
// dùng khi bài viết chưa có ảnh minh hoạ riêng (article.image).
const PLACEHOLDER_BG = ["bg-secondary/15", "bg-primary/15", "bg-accent/15"];

export function ArticleCard({
  article,
  index = 0,
  href,
  articleCount,
  lang = "vi",
}: {
  article: Article;
  index?: number;
  // Đường dẫn tuỳ chỉnh — dùng khi thẻ này đại diện cho cả một chủ đề (xem
  // bên dưới) và cần trỏ tới trang danh mục thay vì bài viết đơn lẻ.
  href?: string;
  // Số bài viết mà thẻ này đại diện — khi > 1 (thẻ đại diện cho một chủ đề
  // có nhiều bài viết), đổi nhãn "Đọc tiếp" thành "Xem tất cả X bài viết".
  articleCount?: number;
  lang?: Lang;
}) {
  const isTopicCard = articleCount !== undefined && articleCount > 1;
  const categoryLabel =
    lang === "en" ? categoryLabelsEn[article.category] : categoryLabels[article.category];
  const readMore = lang === "en" ? "Read more" : "Đọc tiếp";
  const viewAll =
    lang === "en" ? `View all ${articleCount} articles` : `Xem tất cả ${articleCount} bài viết`;

  return (
    <Link
      href={href ?? localizedHref(`/kien-thuc-phap-luat/${article.slug}`, lang)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
    >
      {article.image ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          className={cn(
            "flex aspect-[16/9] items-center justify-center px-6 text-center",
            PLACEHOLDER_BG[index % PLACEHOLDER_BG.length],
          )}
        >
          <span className="text-sm font-semibold uppercase tracking-wide text-ink">
            {categoryLabel}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <Badge tone="primary">{categoryLabel}</Badge>
        <h3 className="mt-3 line-clamp-2 text-base font-bold text-ink group-hover:text-primary-dark">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink/60">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-ink/5 pt-4 text-xs text-ink/50">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(article.published_at)}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary-dark opacity-0 transition-opacity group-hover:opacity-100">
            {isTopicCard ? viewAll : readMore}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
