/**
 * Bản dịch tiếng Anh của các bài Kiến thức pháp luật.
 *
 * ⚠️ Bản dịch cần luật sư rà soát (thuật ngữ pháp lý, số hiệu văn bản). Số
 * hiệu văn bản, số điều, con số, ngày hiệu lực được giữ nguyên như bản tiếng
 * Việt.
 *
 * Cách thêm bản tiếng Anh cho MỘT bài mới: thêm một mục vào `articlesEn` với
 * khoá là `slug` của bài tiếng Việt, gồm `title`, `excerpt`, `content`
 * (giữ nguyên cấu trúc markdown và cú pháp ảnh `![alt](/path.jpg =RỘNGxCAO)`,
 * chỉ dịch phần chữ). Bài nào CHƯA có trong đây thì trang tiếng Anh tự động
 * hiển thị nội dung tiếng Việt (không lỗi).
 */
import type { Article } from "./types";
import type { Lang } from "./i18n";
import { articlesEn } from "./articles-en-content";

export { articlesEn };

/** Có bản tiếng Anh cho slug này không. */
export function hasEnArticle(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(articlesEn, slug);
}

/** Trả về bài đã áp bản dịch tiếng Anh; nếu chưa có thì giữ nguyên tiếng Việt. */
export function localizeArticle(article: Article, lang: Lang): Article {
  if (lang === "vi") return article;
  const en = articlesEn[article.slug];
  if (!en) return article;
  return { ...article, title: en.title, excerpt: en.excerpt, content: en.content };
}

export function localizeArticles(articles: Article[], lang: Lang): Article[] {
  if (lang === "vi") return articles;
  return articles.map((a) => localizeArticle(a, lang));
}
