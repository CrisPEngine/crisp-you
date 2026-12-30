import { getPublishedArticleById } from "@/cms/public-content";
import { response } from "@/cms/content-api/transport";
import { site } from "@/config/site";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id)) ? await getPublishedArticleById(Number(id)) : undefined;
  if (!article) return response({ error: "Not found" }, 404);
  return response({
    id: article.id,
    slug: article.slug,
    title: article.title,
    dek: article.dek,
    seoDescription: article.seoDescription,
    layout: article.layout,
    revision: article.revision,
    _status: "published",
    live: true,
    updatedAt: article.updatedAt,
    publishedAt: article.publishedAt,
    canonicalUrl: `${site.url}/blog/${article.slug}`,
  });
}
