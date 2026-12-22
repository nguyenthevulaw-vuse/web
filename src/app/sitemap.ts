import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { getArticles, getPracticeAreas, getTeamMembers } from "@/lib/queries";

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
    { path: "/kien-thuc-phap-luat", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/hoi-dap", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/lien-he", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/chinh-sach-bao-mat", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/dieu-khoan-su-dung", priority: 0.3, changeFrequency: "yearly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = areas.map((area) => ({
    url: `${siteConfig.url}/dich-vu/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const teamRoutes: MetadataRoute.Sitemap = members.map((member) => ({
    url: `${siteConfig.url}/doi-ngu/${member.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteConfig.url}/kien-thuc-phap-luat/${article.slug}`,
    lastModified: new Date(article.published_at),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...teamRoutes, ...articleRoutes];
}
