import assert from "node:assert/strict";
import { test, before } from "node:test";
import { article, site, externalId, goldenDigest } from "./fixture";
import { projectDocument, projectionDigest, type Projection } from "../../src/cms/content-api/contract";
import { createOnlyHandler } from "../../src/cms/content-api/create-only";
import { legacyHandler } from "../../src/cms/content-api/legacy";
import type { ArticleRow, DraftRepository } from "../../src/cms/content-api/repository";

const copyKey = "synthetic-copy-token";
const legacyKey = "synthetic-legacy-token";
const publishKey = "synthetic-publish-token";
const route = `/api/content/v1/drafts/${externalId}/create-only`;

before(() => {
  Object.assign(process.env, {
    WEBSITE_CMS_ENABLED: "true", WEBSITE_CMS_ISOLATED_TEST: "true", WEBSITE_CMS_ORIGIN: site,
    WEBSITE_DATABASE_URL: "postgresql://fixture@127.0.0.1:55439/crisp_website_synthetic",
    CRISP_CONTENT_API_KEY: legacyKey, CRISP_CONTENT_PUBLISH_KEY: publishKey, CRISP_CREATE_ONLY_DRAFT_KEY: copyKey,
    CRISP_CREATE_ONLY_DRAFT_ENABLED: "true", CRISP_LEGACY_CREATE_ENABLED: "true",
  });
});

function repo() {
  let row: ArticleRow | null = null;
  let creates = 0;
  let observes = 0;
  const repository: DraftRepository = {
    async observe(id, slug) {
      observes++;
      const item = row?.externalId === id || row?.slug === slug ? row : null;
      return { latest: item, base: item };
    },
    async observeById() { return { latest: row, base: row }; },
    async create(projection: Projection) { creates++; row = { ...projection, _status: "draft", id: 123 }; return row.id; },
  };
  return { repository, creates: () => creates, observes: () => observes, tamper: (changes: Partial<ArticleRow>) => { if (row) Object.assign(row, changes); } };
}

function request(method: string, body?: unknown, token = copyKey, headers: Record<string, string> = {}, origin = site) {
  return new Request(`${origin}${route}`, {
    method, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, ...headers },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

async function code(response: Response, status: number, value: string) {
  assert.equal(response.status, status);
  assert.equal(response.headers.get("cache-control"), "no-store");
  const body = await response.json();
  assert.equal(body.ok, false);
  assert.equal(body.code, value);
}

test("R2 exact handover sample and every input field", () => {
  const projection = projectDocument(article, externalId, site);
  assert.ok(projection);
  assert.equal(projectionDigest(projection), goldenDigest);
  for (const key of Object.keys(article)) {
    const reduced: Record<string, unknown> = { ...article };
    delete reduced[key];
    assert.equal(projectDocument(reduced, externalId, site), null, key);
  }
  const replacements = [
    { category: "other" }, { slug: "admin" }, { slug: "content-system-for-founders" }, { heroMediaId: "fake" },
    { sources: [{ title: "Bad", url: "https://u:p@example.invalid" }] },
    { sources: [{ title: "Bad", url: "https://example.invalid", accessedAt: "2026-12-28" }] },
  ];
  for (const change of replacements) assert.equal(projectDocument({ ...article, ...change }, externalId, site), null);
  const changed = projectDocument({ ...article, reviewRequired: false, tags: ["needs-review", "original"] }, externalId, site);
  assert.deepEqual(changed?.tags, ["original"]);
  assert.notEqual(projectionDigest(changed!), goldenDigest);
});

test("Markdown admits the supported vocabulary and rejects unsupported or lossy constructs", () => {
  const supported = "## Research\n\nراجع **المصدر** [الدليل](https://example.invalid).  \nNext line.\n\n### Review\n\n> A note.\n\n1. One\n   - Nested\n2. Two\n\n~~~text\nExample\n~~~\n\n---\n\n*Emphasis* ~~delete~~ `inline`";
  const valid = projectDocument({ ...article, body: [{ type: "richText", markdown: supported }] }, externalId, site);
  assert.ok(valid);
  assert.match(JSON.stringify(valid.layout), /المصدر/);
  for (const markdown of ["# Heading", "#### Heading", "- [x] Task", "[Unsafe](javascript:alert)", "![Photo](https://example.invalid/a)", "<b>HTML</b>", "[Title](https://example.invalid 'title')", "| A | B |\n| --- | --- |\n| C | D |", "> First\n>\n> Second", "~~~text extra\nExample\n~~~"]) {
    assert.equal(projectDocument({ ...article, body: [{ type: "richText", markdown }] }, externalId, site), null, markdown);
  }
});

test("preview is pure, transport and authentication fail closed, preconditions precede storage", async () => {
  const mem = repo();
  const handle = createOnlyHandler(mem.repository);
  const preview = await handle(request("POST", article), externalId);
  assert.equal(preview.status, 200);
  assert.equal((await preview.json()).preview.digest, goldenDigest);
  await code(await handle(request("POST", article, legacyKey), externalId), 401, "unauthorized");
  await code(await handle(request("POST", article, publishKey), externalId), 401, "unauthorized");
  await code(await handle(request("POST", article, copyKey, {}, "https://other.example.invalid"), externalId), 401, "unauthorized");
  await code(await handle(request("POST", article, copyKey, { "Content-Encoding": "gzip" }), externalId), 415, "json_required");
  await code(await handle(request("POST", article, copyKey, { "Content-Length": "524289" }), externalId), 413, "body_too_large");
  await code(await handle(request("POST", "a".repeat(524289)), externalId), 413, "body_too_large");
  const invalid = new Request(`${site}${route}`, { method: "POST", headers: { Authorization: `Bearer ${copyKey}`, "Content-Type": "application/json" }, body: new Uint8Array([0xff]) });
  await code(await handle(invalid, externalId), 400, "invalid_json");
  await code(await handle(request("PUT", article), externalId), 428, "create_precondition_required");
  await code(await handle(request("PUT", { ...article, seoTitle: "Edited" }, copyKey, { "If-None-Match": "*", "X-CRISP-Approved-Digest": goldenDigest }), externalId), 412, "approved_digest_mismatch");
  assert.equal(mem.creates(), 0);
  assert.equal(mem.observes(), 0);
});

test("create-only receipt, duplicate hold and changed revision fail closed", async () => {
  const mem = repo();
  const handle = createOnlyHandler(mem.repository);
  const put = () => handle(request("PUT", article, copyKey, { "If-None-Match": "*", "X-CRISP-Approved-Digest": goldenDigest }), externalId);
  const created = await put();
  assert.equal(created.status, 201);
  const receipt = (await created.json()).receipt;
  assert.equal(receipt.id, "123");
  assert.equal(receipt.digest, goldenDigest);
  assert.deepEqual((await (await handle(request("GET"), externalId)).json()).receipt, receipt);
  await code(await put(), 409, "identity_exists_or_held");
  mem.tamper({ revision: 2 });
  await code(await handle(request("GET"), externalId), 409, "readback_unconfirmed");
  assert.equal(mem.creates(), 1);
});

test("default-off and scopes for both protocols", async () => {
  const mem = repo();
  const createOnly = createOnlyHandler(mem.repository);
  const legacy = legacyHandler(mem.repository);
  process.env.CRISP_CREATE_ONLY_DRAFT_ENABLED = "false";
  try { await code(await createOnly(request("POST", article), externalId), 503, "create_only_disabled"); }
  finally { process.env.CRISP_CREATE_ONLY_DRAFT_ENABLED = "true"; }
  process.env.CRISP_CREATE_ONLY_DRAFT_KEY = legacyKey;
  try { await code(await createOnly(request("POST", article, legacyKey), externalId), 401, "unauthorized"); }
  finally { process.env.CRISP_CREATE_ONLY_DRAFT_KEY = copyKey; }
  await code(await legacy(request("GET"), ["taxonomy"]), 401, "unauthorized");
  const taxonomy = await legacy(request("GET", undefined, legacyKey), ["taxonomy"]);
  assert.equal((await taxonomy.json()).categoryCreationPolicy, "closed");
  await code(await legacy(request("POST", undefined, publishKey), ["drafts", externalId, "publish"]), 403, "automated_publish_disabled");
  await code(await legacy(request("POST", undefined, legacyKey), ["media"]), 403, "media_upload_disabled");
});
