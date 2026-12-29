import { randomBytes } from "node:crypto";
import { canonicalLexical, safeHttps, type LexicalDocument } from "./markdown";
import { categories, contentTypes } from "../taxonomy";
import type { Where } from "payload";
import { getWebsitePayload } from "../payload";
import { canonicalJson, projectionDigest, type Projection, type Receipt, type Source } from "./contract";

export type ArticleRow = Record<string, unknown> & { id: number; externalId: string; slug: string; title: string; revision: number; _status: "draft" | "published" };
type Observed = { base: ArticleRow | null; latest: ArticleRow | null };

export class DraftIdentityConflict extends Error {}

export interface DraftRepository {
  observe(externalId: string, slug?: string): Promise<Observed>;
  observeById(id: number, externalId: string, slug: string): Promise<Observed>;
  create(projection: Projection): Promise<number>;
}

function articleRow(value: unknown): ArticleRow {
  if (!value || typeof value !== "object") throw new Error("Invalid CMS row");
  const row = value as ArticleRow;
  if (!Number.isSafeInteger(row.id) || row.id <= 0 || !Number.isSafeInteger(row.revision) || row.revision <= 0 ||
      typeof row.externalId !== "string" || typeof row.slug !== "string" || typeof row.title !== "string" ||
      !["draft", "published"].includes(row._status)) throw new Error("Invalid CMS row");
  return row;
}

export const draftRepository: DraftRepository = {
  async observe(externalId, slug) {
    const payload = await getWebsitePayload();
    const where: Where = slug ? { or: [{ externalId: { equals: externalId } }, { slug: { equals: slug } }] } : { externalId: { equals: externalId } };
    const find = async (draft: boolean) => {
      const { docs } = await payload.find({ collection: "articles", where, draft, depth: 0, limit: 2, overrideAccess: true });
      if (docs.length > 1) throw new DraftIdentityConflict("Ambiguous article identity");
      return docs[0] ? articleRow(docs[0]) : null;
    };
    return { base: await find(false), latest: await find(true) };
  },

  async observeById(id, externalId, slug) {
    const payload = await getWebsitePayload();
    const find = async (draft: boolean) => {
      const result = await payload.findByID({ collection: "articles", id, draft, depth: 0, disableErrors: true, overrideAccess: true });
      return result ? articleRow(result) : null;
    };
    const [base, latest, identity] = await Promise.all([find(false), find(true), this.observe(externalId, slug)]);
    if (!base || !latest || identity.base?.id !== id || identity.latest?.id !== id) throw new Error("Unconfirmed identity readback");
    return { base, latest };
  },

  async create(projection) {
    const payload = await getWebsitePayload();
    const { site, state, ...data } = projection;
    if (!site || state !== "draft") throw new Error("Expected a site draft");
    const result = await payload.create({ collection: "articles", depth: 0, draft: true, data: { ...data, layout: data.layout.map((block) => ({ ...block, content: addLinkIds(block.content) as LexicalDocument })), _status: "draft" }, overrideAccess: true });
    return articleRow(result).id;
  },
};

function addLinkIds(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(addLinkIds);
  if (value === null || typeof value !== "object") return value;
  const object = value as Record<string, unknown>;
  return {
    ...Object.fromEntries(Object.entries(object).map(([key, child]) => [key, addLinkIds(child)])),
    ...(object.type === "link" ? { id: randomBytes(12).toString("hex") } : {}),
  };
}

function normalizeLayout(value: unknown): Projection["layout"] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 64) throw new Error("Missing draft layout");
  return value.map((block) => {
    if (!block || block.blockType !== "richText" || !block.content?.root || (block.blockName != null && block.blockName !== "") || Object.keys(block).some((key) => !["id", "blockName", "blockType", "content"].includes(key))) throw new Error("Unexpected draft block");
    return { blockType: "richText", content: canonicalLexical(block.content) };
  });
}

function normalizeSources(value: unknown, legacy: boolean): Source[] {
  if (!Array.isArray(value) || value.length > 50) throw new Error("Invalid stored sources");
  return value.map((source) => {
    if (!source || typeof source.title !== "string" || typeof source.url !== "string" || !safeHttps(source.url) || (source.accessedAt != null && !legacy) ||
      (source.publisher != null && typeof source.publisher !== "string") ||
      Object.keys(source).some((key) => !["id", "title", "url", "publisher", "accessedAt"].includes(key))) throw new Error("Unexpected draft source");
    return { title: source.title, url: source.url, publisher: source.publisher || null, ...(source.accessedAt != null ? { accessedAt: source.accessedAt } : {}) };
  });
}

function stringField(row: ArticleRow, key: string): string {
  const value = row[key];
  if (typeof value !== "string" || !value) throw new Error("Missing persisted article field");
  return value;
}

function listField(row: ArticleRow, key: string): string[] {
  const value = row[key];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) throw new Error("Invalid persisted list");
  return value;
}

function draftProjection(row: ArticleRow, site: string, legacy: boolean): Projection {
  if (row._status !== "draft" || row.revision !== 1 || row.noIndex !== true || typeof row.featured !== "boolean" || typeof row.pillar !== "boolean" ||
      ["publishedAt", "hero", "author", "scheduledAt", "importedReview", "scheduledPublishAt", "scheduleRevision", "scheduleState", "publishIdempotencyKey", "ogImage", "importedRevision", "substantiveUpdatedAt", "reviewedAt"].some((field) => row[field] != null)) throw new Error("Article no longer matches create-only scope");
  const category = categories.find(({ id }) => id === row.category)?.id;
  const contentType = contentTypes.find((type) => type === row.contentType);
  if (!category || !contentType) throw new Error("Invalid persisted taxonomy");
  return {
    site, externalId: row.externalId, slug: row.slug, title: row.title, dek: stringField(row, "dek"), category, contentType,
    seoTitle: stringField(row, "seoTitle"), seoDescription: stringField(row, "seoDescription"), revision: 1, state: "draft", noIndex: true,
    tags: listField(row, "tags"), relatedSlugs: listField(row, "relatedSlugs"), toolSlugs: listField(row, "toolSlugs"), sources: normalizeSources(row.sources, legacy),
    layout: normalizeLayout(row.layout), featured: row.featured, pillar: row.pillar,
  };
}

export function receiptFromRows({ base, latest }: Observed, site: string, expectedId: number, externalId: string, legacy = false): Receipt {
  if (!base || !latest || base.id !== expectedId || latest.id !== expectedId || base.externalId !== externalId || latest.externalId !== externalId) throw new Error("Readback identity is unconfirmed");
  const projection = draftProjection(base, site, legacy);
  if (canonicalJson(projection) !== canonicalJson(draftProjection(latest, site, legacy))) throw new Error("Readback projections differ");
  return { site, externalId, digest: projectionDigest(projection), projection, id: String(base.id), revision: 1, state: "draft" };
}
