import type { MetadataRoute } from "next";
import { allPublishedArticles } from "@/cms/public-content";
import { isHostedPreview } from "@/config/deployment";
import { site } from "@/config/site";
import { publicRoutes } from "@/content/routes";

/** Static pages first, then CMS articles. A static page always wins if both use the same address. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isHostedPreview()) return [];
  const entries = new Map(publicRoutes.map(({ path, modified }) => [`${site.url}${path}`, modified]));
  try {
    for (const { slug, publishedAt, updatedAt } of await allPublishedArticles()) {
      const url = `${site.url}/blog/${slug}`;
      if (slug && publishedAt && !entries.has(url)) entries.set(url, updatedAt ?? publishedAt);
    }
  } catch {
    // The marketing pages stay listed. The log line is the signal that CMS articles are missing.
    console.error("SITEMAP_INCOMPLETE: published CMS articles could not be read.");
  }
  return [...entries].map(([url, lastModified]) => ({ url, lastModified }));
}
