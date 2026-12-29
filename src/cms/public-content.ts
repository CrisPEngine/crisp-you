import { cache } from "react";
import { connection } from "next/server";
import type { Where } from "payload";
import { getWebsitePayload } from "./payload";
import { cmsEnabled } from "./settings";

export type EditorialBlock = { blockType: "richText"; content: { root: { children: unknown[] } } }
  | { blockType: "callout"; heading: string; text: string }
  | { blockType: "cta"; href: string; label: string };

export type EditorialDocument = {
  id: number;
  title: string;
  layout: EditorialBlock[];
  intro?: string;
  seoTitle?: string;
  seoDescription?: string;
  slug?: string;
  dek?: string;
  category?: string;
  publishedAt?: string;
  revision?: number;
  updatedAt?: string;
  sources?: { title: string; url: string; publisher?: string }[];
};

function publicWhere(where?: Where): Where {
  return { and: [
    { _status: { equals: "published" } }, { noIndex: { equals: false } },
    { publishedAt: { less_than_equal: new Date().toISOString() } },
    ...(where ? [where] : []),
  ] };
}

async function readPublished(collection: "articles" | "marketing-pages", where?: Where, limit = 200): Promise<EditorialDocument[]> {
  if (!cmsEnabled()) return [];
  await connection();
  try {
    const payload = await getWebsitePayload();
    const { docs } = await payload.find({ collection, where: publicWhere(where), draft: false, depth: 0, sort: "-publishedAt", limit, overrideAccess: false });
    return docs as unknown as EditorialDocument[];
  } catch {
    console.error("Published website content could not be loaded.");
    return [];
  }
}

export const listPublishedArticles = cache(() => readPublished("articles"));
export const getPublishedArticle = cache(async (slug: string) => (await readPublished("articles", { slug: { equals: slug } }, 1))[0]);
export const getPublishedPage = cache(async (path: string) => (await readPublished("marketing-pages", { path: { equals: path } }, 1))[0]);

export async function getPublishedArticleById(id: number) {
  return (await readPublished("articles", { id: { equals: id } }, 1))[0];
}

export const readPublishedGlobals = cache(async () => {
  if (!cmsEnabled()) return null;
  await connection();
  try {
    const payload = await getWebsitePayload();
    const read = <Slug extends "navigation" | "footer" | "seo">(slug: Slug) => payload.findGlobal({ slug, draft: false, depth: 0, overrideAccess: true });
    const [navigation, footer, seo] = await Promise.all([read("navigation"), read("footer"), read("seo")]);
    return {
      navigation: navigation._status === "published" ? publicLinks(navigation.links) : [],
      footer: footer._status === "published" ? publicLinks(footer.links) : [],
      description: seo._status === "published" && typeof seo.defaultDescription === "string" ? seo.defaultDescription : undefined,
    };
  } catch {
    console.error("Published website settings could not be loaded.");
    return null;
  }
});

export type EditorialLink = { label: string; href: string };

function publicLinks(value: unknown): EditorialLink[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is EditorialLink => Boolean(item && typeof item.label === "string" && typeof item.href === "string" && /^\/(?!\/)[a-z0-9/#_-]*$/.test(item.href)));
}
