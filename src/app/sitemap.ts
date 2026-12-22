import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { getArticles, getPracticeAreas, getTeamMembers } from "@/lib/queries";

// Những đường dẫn có cả bản tiếng Việt (gốc) và bản tiếng Anh (/en) — khai báo
// hreflang để công cụ tìm kiếm hiểu quan hệ song ngữ. Bài Kiến thức pháp luật
// chưa có bản tiếng Anh nên không có hreflang.
function bilingual(
  path: string,
  lastModified: Date,
  priority: number,
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly",
): MetadataRoute.Sitemap {
  const viUrl = `${siteConfig.url}${path}`;
  const enUrl = `${siteConfig.url}/en${path === "" ? "" : path}` || `${siteConfig.url}/en`;
  const languages = { "vi-VN": viUrl || `${siteConfig.url}/`, en: enUrl };
  return [
    { url: viUrl || `${siteConfig.url}/`, lastModified, changeFrequency, priority, alternates: { languages } },
    { url: enUrl, lastModified, changeFrequency, priority: Math.max(0.1, priority - 0.1), alternates: { languages } },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [areas, members, articles] = await Promise.all([
    getPracticeAreas(),
    getTeamMembers(),
    getArticles(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/gioi-thieu", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/dich-vu", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/doi-ngu", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/hoi-dap", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/lien-he", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/chinh-sach-bao-mat", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/dieu-khoan-su-dung", priority: 0.3, changeFrequency: "yearly" as const },
  ].flatMap(({ path, priority, changeFrequency }) => bilingual(path, now, priority, changeFrequency));

  // Trang danh sách Kiến thức pháp luật chỉ có bản tiếng Việt.
  staticRoutes.push({
    url: `${siteConfig.url}/kien-thuc-phap-luat`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  });

  const serviceRoutes: MetadataRoute.Sitemap = areas.flatMap((area) =>
    bilingual(`/dich-vu/${area.slug}`, now, 0.8, "monthly"),
  );

  const teamRoutes: MetadataRoute.Sitemap = members.flatMap((member) =>
    bilingual(`/doi-ngu/${member.slug}`, now, 0.6, "monthly"),
  );

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteConfig.url}/kien-thuc-phap-luat/${article.slug}`,
    lastModified: new Date(article.published_at),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...teamRoutes, ...articleRoutes];
}
