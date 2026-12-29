import type { Access, Block, CollectionBeforeChangeHook, CollectionConfig, Field, GlobalConfig } from "payload";
import { blogSlugs } from "../content/blog";
import { categories, contentTypes, validArticleSlug } from "./taxonomy";
import { publicPublicationWhere } from "./publication";

const staff: Access = ({ req }) => req.user?.collection === "editors";
const publisher: Access = (args) => staff(args) === true && args.req.user?.role === "publisher";
const publishedAccess: Access = (args) => staff(args) || publicPublicationWhere();
const deny: Access = () => false;

function internalLink(value: unknown) {
  return (typeof value === "string" && /^\/(?!\/)[a-z0-9/#_-]*$/.test(value)) || "Use a site-relative path.";
}

function sourceUrl(value: unknown) {
  try {
    const url = new URL(String(value));
    if (url.protocol === "https:" && !url.username && !url.password) return true;
  } catch { /* Validation error below. */ }
  return "Use an HTTPS URL without credentials.";
}

const seoFields: Field[] = [
  { name: "seoTitle", type: "text", maxLength: 300 },
  { name: "seoDescription", type: "textarea", maxLength: 4000 },
];

const sources: Field = {
  name: "sources", type: "array", maxRows: 50, fields: [
    { name: "title", type: "text", required: true, maxLength: 500 },
    { name: "url", type: "text", required: true, maxLength: 2048, validate: sourceUrl },
    { name: "publisher", type: "text", maxLength: 200 },
    { name: "accessedAt", type: "date" },
  ],
};

const richText: Block = { slug: "richText", fields: [{ name: "content", type: "richText", required: true }] };
const callout: Block = { slug: "callout", fields: [{ name: "heading", type: "text", required: true }, { name: "text", type: "textarea", required: true }] };
const linkFields: Field[] = [{ name: "label", type: "text", required: true }, { name: "href", type: "text", required: true, validate: internalLink }];
const cta: Block = { slug: "cta", fields: linkFields };
const editorialBlocks = [richText, callout, cta];

export const Editors: CollectionConfig = {
  slug: "editors",
  auth: { tokenExpiration: 60 * 60, maxLoginAttempts: 5, lockTime: 10 * 60 * 1000, cookies: { sameSite: "Lax", secure: process.env.NODE_ENV === "production" } },
  access: { read: staff, create: publisher, update: publisher, delete: deny },
  fields: [{ name: "role", type: "select", options: ["editor", "publisher"], defaultValue: "editor", required: true }],
};

const publicationFields: Field[] = [
  { name: "noIndex", type: "checkbox", defaultValue: true, required: true, access: { update: ({ req }) => req.user?.collection === "editors" && req.user.role === "publisher" } },
  { name: "publishedAt", type: "date", admin: { readOnly: true } },
  ...seoFields,
];

const validateEditorialPublish: CollectionBeforeChangeHook = ({ data, originalDoc, req }) => {
  if (data._status === "published") {
    if (req.user?.collection !== "editors" || req.user?.role !== "publisher") throw new Error("A website publisher is required.");
    data.publishedAt = originalDoc?.publishedAt ?? new Date().toISOString();
  } else if (!originalDoc?.publishedAt) {
    data.publishedAt = null;
    data.noIndex = true;
  }
  return data;
};

export const Articles: CollectionConfig = {
  slug: "articles",
  admin: { useAsTitle: "title", preview: (doc) => typeof doc.id === "number" ? `/editorial-preview/articles/${doc.id}` : null },
  access: { read: publishedAccess, create: staff, update: staff, delete: deny, readVersions: staff },
  versions: { drafts: { validate: true }, maxPerDoc: 100 },
  hooks: { beforeChange: [validateEditorialPublish, ({ data, originalDoc, operation }) => {
    if (operation === "update" && originalDoc && (data.externalId !== undefined && data.externalId !== originalDoc.externalId || data.slug !== undefined && data.slug !== originalDoc.slug)) throw new Error("Article identity and public path are immutable.");
    data.revision = operation === "update" ? Number(originalDoc?.revision) + 1 : 1;
    return data;
  }] },
  fields: [
    { name: "externalId", type: "text", unique: true, required: true, maxLength: 81, validate: (value: unknown) => (typeof value === "string" && /^[a-z0-9][a-z0-9_-]{2,80}$/.test(value)) || "Use a stable external ID." },
    { name: "slug", type: "text", unique: true, required: true, validate: (value: unknown) => (validArticleSlug(value) && !blogSlugs.includes(value)) || "Use an available article slug." },
    { name: "revision", type: "number", min: 1, defaultValue: 1, required: true, admin: { readOnly: true } },
    { name: "title", type: "text", required: true, maxLength: 300 },
    { name: "dek", type: "textarea", required: true, maxLength: 4000 },
    { name: "category", type: "select", options: categories.map(({ id, name }) => ({ value: id, label: name })), required: true },
    { name: "contentType", type: "select", options: [...contentTypes], required: true },
    { name: "tags", type: "json", defaultValue: [] },
    { name: "relatedSlugs", type: "json", defaultValue: [] },
    { name: "toolSlugs", type: "json", defaultValue: [] },
    sources,
    { name: "layout", type: "blocks", blocks: editorialBlocks, required: true, minRows: 1, maxRows: 64 },
    { name: "author", type: "relationship", relationTo: "authors" },
    { name: "hero", type: "upload", relationTo: "media" },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "pillar", type: "checkbox", defaultValue: false },
    ...publicationFields,
  ],
};

export const MarketingPages: CollectionConfig = {
  slug: "marketing-pages",
  admin: { useAsTitle: "title", preview: (doc) => typeof doc.id === "number" ? `/editorial-preview/marketing-pages/${doc.id}` : null },
  access: { read: publishedAccess, create: staff, update: staff, delete: deny, readVersions: staff },
  versions: { drafts: { validate: true }, maxPerDoc: 100 },
  hooks: { beforeChange: [validateEditorialPublish] },
  fields: [
    { name: "path", type: "select", options: ["/about", "/product", "/integrations", "/trust"], unique: true, required: true },
    { name: "title", type: "text", required: true },
    { name: "intro", type: "textarea", required: true },
    { name: "layout", type: "blocks", blocks: editorialBlocks, required: true, minRows: 1, maxRows: 24 },
    ...publicationFields,
  ],
};

function referenceCollection(slug: string, fields: Field[]): CollectionConfig {
  return { slug, access: { read: staff, create: staff, update: staff, delete: deny }, fields };
}

const name: Field = { name: "name", type: "text", required: true };
export const Categories = referenceCollection("categories", [name, { name: "key", type: "text", required: true, unique: true }, { name: "description", type: "textarea" }]);
export const Tags = referenceCollection("tags", [name, { name: "key", type: "text", required: true, unique: true }]);
export const Authors = referenceCollection("authors", [name, { name: "bio", type: "textarea" }]);

export const Media: CollectionConfig = {
  ...referenceCollection("media", [
    { name: "alt", type: "text", required: true }, { name: "credit", type: "text", required: true }, { name: "licence", type: "text", required: true },
  ]),
  upload: { staticDir: process.env.WEBSITE_MEDIA_DIR ?? "/tmp/crisp-website-media-disabled", mimeTypes: ["image/jpeg", "image/png", "image/webp"] },
};

function editorialGlobal(slug: string, fields: Field[]): GlobalConfig {
  return { slug, access: { read: staff, update: publisher, readVersions: staff }, versions: { drafts: true, max: 25 }, fields };
}

export const Navigation = editorialGlobal("navigation", [{ name: "links", type: "array", maxRows: 6, fields: linkFields }]);
export const Footer = editorialGlobal("footer", [{ name: "links", type: "array", maxRows: 6, fields: linkFields }]);
export const Seo = editorialGlobal("seo", [{ name: "defaultDescription", type: "textarea", maxLength: 4000 }]);
