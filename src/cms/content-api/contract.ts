import { createHash } from "node:crypto";
import { blogSlugs } from "../../content/blog";
import { categories, contentTypes, validArticleSlug } from "../taxonomy";
import { markdownToLexical, safeHttps, type LexicalDocument } from "./markdown";

export const r2Id = /^cce-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
export const legacyId = /^[a-z0-9][a-z0-9_-]{2,80}$/;
export const digestPattern = /^[a-f0-9]{64}$/;

const fields = ["schemaVersion", "externalId", "slug", "title", "dek", "category", "contentType", "seoTitle", "seoDescription", "tags", "relatedArticleSlugs", "relatedToolSlugs", "sources", "featured", "pillar", "reviewRequired", "body"];
const stringLimits = { title: 300, dek: 4000, category: 100, contentType: 100, seoTitle: 300, seoDescription: 4000 };

export type Source = { title: string; url: string; publisher: string | null; accessedAt?: string };
export type Projection = {
  site: string; externalId: string; slug: string; title: string; dek: string; category: typeof categories[number]["id"]; contentType: typeof contentTypes[number];
  seoTitle: string; seoDescription: string; revision: 1; state: "draft"; tags: string[]; relatedSlugs: string[];
  toolSlugs: string[]; sources: Source[]; layout: { blockType: "richText"; content: LexicalDocument }[];
  featured: boolean; pillar: boolean; noIndex: true;
};
export type Receipt = { site: string; externalId: string; digest: string; projection: Projection; id: string; revision: 1; state: "draft" };

function object(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function exactKeys(value: Record<string, unknown>, allowed: string[]) {
  return Object.keys(value).every((key) => allowed.includes(key));
}

function metadataString(value: unknown, max: number): value is string {
  return typeof value === "string" && Boolean(value) && value.length <= max && value.trim() === value && !/[\x00-\x1f\x7f]/u.test(value);
}

function stringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.length <= 100 && value.every((item) => metadataString(item, 200));
}

function normalizeSources(value: unknown, legacy: boolean): Source[] | null {
  if (!Array.isArray(value) || value.length > 50) return null;
  const result: Source[] = [];
  for (const source of value) {
    if (!object(source) || !exactKeys(source, legacy ? ["title", "url", "publisher", "accessedAt"] : ["title", "url", "publisher"])) return null;
    if (!metadataString(source.title, 500) || !metadataString(source.url, 2048) || !safeHttps(source.url)) return null;
    if (source.publisher !== undefined && !metadataString(source.publisher, 200)) return null;
    const record: Source = { title: source.title, url: source.url, publisher: source.publisher ? String(source.publisher) : null };
    if (source.accessedAt !== undefined) {
      if (!metadataString(source.accessedAt, 100) || !Number.isFinite(Date.parse(source.accessedAt))) return null;
      record.accessedAt = new Date(source.accessedAt).toISOString();
    }
    result.push(record);
  }
  return result;
}

export function projectDocument(input: unknown, externalId: string, site: string, legacy = false): Projection | null {
  if (!object(input) || !exactKeys(input, fields) || fields.some((key) => !Object.hasOwn(input, key))) return null;
  if (input.schemaVersion !== 1 || input.externalId !== externalId || !validArticleSlug(input.slug) || blogSlugs.includes(input.slug)) return null;
  if (!Object.entries(stringLimits).every(([key, max]) => metadataString(input[key], max))) return null;
  const category = categories.find(({ id }) => id === input.category)?.id;
  const contentType = contentTypes.find((type) => type === input.contentType);
  if (!category || !contentType) return null;
  if (!stringList(input.tags) || !stringList(input.relatedArticleSlugs) || !stringList(input.relatedToolSlugs)) return null;
  if (typeof input.featured !== "boolean" || typeof input.pillar !== "boolean" || typeof input.reviewRequired !== "boolean") return null;
  const sources = normalizeSources(input.sources, legacy);
  if (!sources || !Array.isArray(input.body) || input.body.length === 0 || input.body.length > 64) return null;
  const tags = input.tags.filter((tag) => tag !== "needs-review" || input.reviewRequired);
  if (input.reviewRequired && !tags.includes("needs-review")) tags.push("needs-review");
  if (tags.length > 100) return null;
  const layout: Projection["layout"] = [];
  let length = 0;
  try {
    for (const section of input.body) {
      if (!object(section) || !exactKeys(section, ["type", "markdown"]) || section.type !== "richText" || typeof section.markdown !== "string" || !section.markdown.trim() || section.markdown.includes("\0")) return null;
      length += section.markdown.length;
      if (length > 160_000) return null;
      layout.push({ blockType: "richText", content: markdownToLexical(section.markdown) });
    }
  } catch {
    return null;
  }
  return {
    site, externalId, slug: input.slug, title: String(input.title), dek: String(input.dek), category, contentType, seoTitle: String(input.seoTitle), seoDescription: String(input.seoDescription),
    revision: 1, state: "draft", tags, relatedSlugs: input.relatedArticleSlugs, toolSlugs: input.relatedToolSlugs, sources, layout,
    featured: input.featured, pillar: input.pillar, noIndex: true,
  };
}

function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (!object(value)) return value;
  return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sorted(value[key])]));
}

export function canonicalJson(value: unknown): string {
  return JSON.stringify(sorted(value));
}

export function projectionDigest(projection: Projection): string {
  return createHash("sha256").update(canonicalJson(projection), "utf8").digest("hex");
}
