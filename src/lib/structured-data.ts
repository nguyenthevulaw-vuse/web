/**
 * Các hàm dựng dữ liệu có cấu trúc (schema.org / JSON-LD) phục vụ SEO.
 * Mọi thông tin đều lấy từ siteConfig và nội dung thật của trang.
 */
import { siteConfig } from "./site-config";
import type { Article } from "./types";

const ORG_ID = `${siteConfig.url}/#organization`;

/** Hồ sơ doanh nghiệp (LegalService) + website — dùng chung toàn site. */
export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": ORG_ID,
        name: siteConfig.fullName,
        alternateName: [siteConfig.shortLegalName, siteConfig.tradingName],
        url: siteConfig.url,
        logo: `${siteConfig.url}/brand/ntvlaw-logo.png`,
        image: `${siteConfig.url}/brand/ntvlaw-logo-original.png`,
        description: siteConfig.description,
        telephone: siteConfig.contact.hotline,
        email: siteConfig.contact.email,
        foundingDate: "2011",
        founder: {
          "@type": "Person",
          name: siteConfig.director.name,
          jobTitle: siteConfig.director.title,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "52/1 Quốc lộ 1, Phường Tăng Nhơn Phú",
          addressLocality: "Thành phố Hồ Chí Minh",
          addressCountry: "VN",
        },
        areaServed: { "@type": "Country", name: "Việt Nam" },
        knowsLanguage: ["vi", "en"],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "08:00",
            closes: "12:00",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "vi-VN",
      },
    ],
  };
}

/** Dữ liệu bài viết (Article) cho trang chi tiết Kiến thức pháp luật. */
export function articleLd(article: Article) {
  const urlPath = `${siteConfig.url}/kien-thuc-phap-luat/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    ...(article.image ? { image: `${siteConfig.url}${article.image}` } : {}),
    datePublished: article.published_at,
    dateModified: article.published_at,
    inLanguage: "vi-VN",
    author: { "@type": "Person", name: article.author },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": urlPath },
    url: urlPath,
  };
}

/** Dữ liệu bài viết (Article) cho trang chi tiết tiếng Anh. */
export function articleLdEn(article: Article) {
  const urlPath = `${siteConfig.url}/en/kien-thuc-phap-luat/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    ...(article.image ? { image: `${siteConfig.url}${article.image}` } : {}),
    datePublished: article.published_at,
    dateModified: article.published_at,
    inLanguage: "en",
    author: { "@type": "Person", name: article.author },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": urlPath },
    url: urlPath,
  };
}

/** Breadcrumb cho SEO. items: [{ name, url(path tương đối) }]. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.path}`,
    })),
  };
}

/** Trang Hỏi đáp (FAQPage). */
export function faqLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
