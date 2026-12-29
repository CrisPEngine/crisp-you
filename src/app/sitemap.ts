import { listPublishedArticles } from "@/cms/public-content";
import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { buildSitemapPaths, getRouteMeta } from "@/content/routes";
import { isHostedPreview } from "@/config/deployment";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isHostedPreview()) return [];
  const lastModified = new Date();
  const staticRoutes = buildSitemapPaths().map((path) => {
    const meta = getRouteMeta(path);
    return {
      url: `${site.url}${path}`,
      lastModified,
      changeFrequency: meta.changeFrequency ?? "monthly",
      priority: meta.priority ?? 0.7,
    };
  });
  const articles = (await listPublishedArticles()).flatMap((article) => article.slug && article.publishedAt ? [{ url: `${site.url}/blog/${article.slug}`, lastModified: article.publishedAt }] : []);
  return [...staticRoutes, ...articles];
}
