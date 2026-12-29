import { cmsEnabled, isolatedCmsTest } from "../settings";
import { categories, contentTypes } from "../taxonomy";
import { legacyId, projectDocument, projectionDigest } from "./contract";
import { DraftIdentityConflict, draftRepository, receiptFromRows, type DraftRepository } from "./repository";
import { credentialValid, jsonBody, perScopeRateLimit, response, trustedSite } from "./transport";

function error(status: number, code: string, message: string, fields?: Record<string, unknown>) {
  return response({ ok: false, code, message, ...fields }, status, status === 429 ? { "Retry-After": "60" } : {});
}

export function legacyHandler(repository: DraftRepository) {
  const withinBudget = perScopeRateLimit();
  return async function handle(request: Request, path: string[]) {
    const [kind, externalId, action, extra] = path;
    const method = request.method;
    const publicationWrite = (kind === "drafts" && action === "publish" && method === "POST") || (kind === "articles" && !action && method === "PATCH");
    const taxonomy = kind === "taxonomy" && !externalId && method === "GET";
    const media = kind === "media" && !externalId && method === "POST";
    const draft = kind === "drafts" && Boolean(externalId) && ((!action && ["GET", "PUT"].includes(method)) || (action === "publication" && method === "GET"));
    if (extra || !(taxonomy || media || draft || publicationWrite)) return error(404, "not_found", "Content endpoint not found.");
    if (!cmsEnabled()) return error(503, "content_api_disabled", "Content API is disabled.");
    const site = trustedSite(request);
    const legacyKey = process.env.CRISP_CONTENT_API_KEY;
    const publishKey = process.env.CRISP_CONTENT_PUBLISH_KEY;
    const copyOnlyKey = process.env.CRISP_CREATE_ONLY_DRAFT_KEY;
    const authenticated = publicationWrite
      ? credentialValid(request, publishKey, [legacyKey, copyOnlyKey])
      : credentialValid(request, legacyKey, [publishKey, copyOnlyKey]);
    if (!site || !authenticated) return error(401, "unauthorized", "Invalid content API credential.");
    if (!withinBudget()) return error(429, "rate_limited", "Content API rate limit reached.");
    if (publicationWrite) return error(403, "automated_publish_disabled", "Automated publication is disabled.");
    if (media) return error(403, "media_upload_disabled", "Media upload is disabled.");
    if (taxonomy) return response({ ok: true, schemaVersion: 1, categoryCreationPolicy: "closed", categories, contentTypes, tags: { policy: "open", suggested: ["orchestration", "editorial"] }, tools: [], requiredMetadata: ["title", "slug", "dek", "seoTitle", "seoDescription"] });
    if (!legacyId.test(externalId)) return error(400, "invalid_external_id", "Invalid draft identity.");

    if (method === "GET") {
      try {
        const { base, latest } = await repository.observe(externalId);
        if (!base && !latest) return error(404, "not_found", "Draft not found.");
        if (!base || !latest || base.id !== latest.id) return error(409, "readback_unconfirmed", "Draft identity could not be confirmed.");
        const row = action === "publication" && base._status === "published" ? base : latest;
        const live = row._status === "published" && row.noIndex === false && typeof row.publishedAt === "string";
        if (action === "publication") return response({ ok: true, publication: { externalId, revision: row.revision, status: row._status, live, title: row.title, dek: row.dek, canonicalUrl: live ? `${site}/blog/${row.slug}` : null, publishedAt: row.publishedAt ?? null, updatedAt: row.updatedAt } });
        return response({ ok: true, draft: { revision: row.revision, status: row._status, title: row.title, category: row.category ?? null, slug: row.slug } });
      } catch (failure) {
        if (failure instanceof DraftIdentityConflict) return error(409, "readback_unconfirmed", "Draft identity could not be confirmed.");
        return error(503, "readback_unconfirmed", "Draft could not be read.");
      }
    }

    if (!isolatedCmsTest() || process.env.CRISP_LEGACY_CREATE_ENABLED !== "true") return error(403, "draft_write_disabled", "Legacy draft writes are disabled.");
    const parsed = await jsonBody(request);
    if ("code" in parsed) return error(parsed.status, parsed.code, "The draft request could not be read.");
    if (!parsed.body || typeof parsed.body !== "object" || Array.isArray(parsed.body)) return error(422, "invalid_draft", "Invalid draft document.");
    const { mode, baseRevision, ...input } = parsed.body as Record<string, unknown>;
    if (input.externalId !== externalId) return error(422, "invalid_draft", "Route and document identities must match.");
    if (mode !== "update") return error(403, "draft_mode_disabled", "Legacy draft edits are disabled.");
    const projection = projectDocument(input, externalId, site, true);
    if (!projection) return error(422, "invalid_draft", "Invalid or unsupported draft document.");
    try {
      const { base, latest } = await repository.observe(externalId, projection.slug);
      if (baseRevision !== undefined) return error(409, "stale_revision", "Legacy creation requires an unused identity and no base revision.", { currentRevision: latest?.externalId === externalId ? latest.revision : undefined });
      if (base || latest) return error(409, "identity_exists_or_held", "The draft identity or slug is already held.");
      const id = await repository.create(projection);
      const receipt = receiptFromRows(await repository.observeById(id, externalId, projection.slug), site, id, externalId, true);
      if (receipt.digest !== projectionDigest(projection)) return error(409, "create_unconfirmed_do_not_retry", "Draft creation could not be confirmed.");
      return response({ ok: true, revision: receipt.revision, adminUrl: `${site}/admin/collections/articles/${id}`, previewUrl: `${site}/editorial-preview/articles/${id}` });
    } catch (failure) {
      if (failure instanceof DraftIdentityConflict) return error(409, "identity_exists_or_held", "The draft identity or slug is already held.");
      return error(409, "create_unconfirmed_do_not_retry", "Draft creation could not be confirmed.");
    }
  };
}

export const handleLegacy = legacyHandler(draftRepository);
