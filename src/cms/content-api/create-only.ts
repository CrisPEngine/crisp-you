import { cmsEnabled, isolatedCmsTest } from "../settings";
import { digestPattern, projectDocument, projectionDigest, r2Id } from "./contract";
import { DraftIdentityConflict, draftRepository, receiptFromRows, type DraftRepository } from "./repository";
import { credentialValid, jsonBody, perScopeRateLimit, r2Error, response, trustedSite } from "./transport";

export function createOnlyHandler(repository: DraftRepository) {
  const withinBudget = perScopeRateLimit();

  return async function handle(request: Request, externalId: string) {
    if (!cmsEnabled() || !isolatedCmsTest() || process.env.CRISP_CREATE_ONLY_DRAFT_ENABLED !== "true") return r2Error(503, "create_only_disabled");
    const site = trustedSite(request);
    if (!site || !credentialValid(request, process.env.CRISP_CREATE_ONLY_DRAFT_KEY, [process.env.CRISP_CONTENT_API_KEY, process.env.CRISP_CONTENT_PUBLISH_KEY])) return r2Error(401, "unauthorized");
    if (!withinBudget()) return r2Error(429, "rate_limited", { "Retry-After": "60" });
    if (!r2Id.test(externalId)) return r2Error(400, "invalid_external_id");

    if (request.method === "GET") {
      try {
        const { base, latest } = await repository.observe(externalId);
        if (!base && !latest) return r2Error(404, "not_found");
        if (!base || !latest) return r2Error(409, "readback_unconfirmed");
        const rows = await repository.observeById(base.id, externalId, base.slug);
        return response({ ok: true, receipt: receiptFromRows(rows, site, base.id, externalId) });
      } catch {
        return r2Error(409, "readback_unconfirmed");
      }
    }

    const approved = request.headers.get("x-crisp-approved-digest");
    if (request.method === "PUT" && (request.headers.get("if-none-match") !== "*" || !digestPattern.test(approved ?? ""))) return r2Error(428, "create_precondition_required");
    const parsed = await jsonBody(request);
    if ("code" in parsed) return r2Error(parsed.status, parsed.code);
    const projection = projectDocument(parsed.body, externalId, site);
    if (!projection) return r2Error(422, "invalid_create_only_document");
    const digest = projectionDigest(projection);
    if (request.method === "POST") return response({ ok: true, preview: { site, externalId, digest, projection } });

    if (approved !== digest) return r2Error(412, "approved_digest_mismatch");
    try {
      const { base, latest } = await repository.observe(externalId, projection.slug);
      if (base || latest) return r2Error(409, "identity_exists_or_held");
    } catch (error) {
      if (error instanceof DraftIdentityConflict) return r2Error(409, "identity_exists_or_held");
      return r2Error(503, "receiver_unconfirmed_do_not_retry");
    }
    try {
      const actualId = await repository.create(projection);
      const rows = await repository.observeById(actualId, externalId, projection.slug);
      const receipt = receiptFromRows(rows, site, actualId, externalId);
      if (receipt.digest !== digest) return r2Error(409, "create_unconfirmed_do_not_retry");
      return response({ ok: true, receipt }, 201);
    } catch {
      return r2Error(409, "create_unconfirmed_do_not_retry");
    }
  };
}

export const handleCreateOnly = createOnlyHandler(draftRepository);
