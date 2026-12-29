import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";
import { article, site, goldenDigest } from "./fixture";
import { createOnlyHandler } from "../../src/cms/content-api/create-only";
import { legacyHandler } from "../../src/cms/content-api/legacy";
import { draftRepository } from "../../src/cms/content-api/repository";
import { projectDocument } from "../../src/cms/content-api/contract";
import { canonicalOrigin, isolatedCmsTest } from "../../src/cms/settings";
import { getWebsitePayload } from "../../src/cms/payload";

let payload: Awaited<ReturnType<typeof getWebsitePayload>>;
const key = () => process.env.CRISP_CREATE_ONLY_DRAFT_KEY!;
const legacy = () => process.env.CRISP_CONTENT_API_KEY!;
const synthetic = () => {
  const uuid = randomUUID();
  return { ...article, externalId: `cce-${uuid}`, slug: `synthetic-${uuid}` };
};

before(async () => {
  if (!isolatedCmsTest() || canonicalOrigin() !== site) throw new Error("The PostgreSQL tests require an explicitly enabled isolated test database and the synthetic site origin.");
  payload = await getWebsitePayload();
});
after(async () => { await payload?.db.destroy?.(); });

function jsonRequest(method: string, path: string, secret: string, body?: unknown, digest?: string, origin = site) {
  return new Request(`${origin}${path}`, { method, headers: {
    "Content-Type": "application/json", Authorization: `Bearer ${secret}`,
    ...(digest ? { "If-None-Match": "*", "X-CRISP-Approved-Digest": digest } : {}),
  }, body: body === undefined ? undefined : JSON.stringify(body) });
}

function pathFor(id: string) { return `/api/content/v1/drafts/${id}/create-only`; }

async function createInput(handle: ReturnType<typeof createOnlyHandler>, input: typeof article) {
  const path = pathFor(input.externalId);
  const preview = await handle(jsonRequest("POST", path, key(), input), input.externalId);
  assert.equal(preview.status, 200);
  const { digest } = (await preview.json()).preview;
  return () => handle(jsonRequest("PUT", path, key(), input, digest), input.externalId);
}

async function assertReceipt(response: Response, input: typeof article) {
  const body = await response.json();
  assert.equal(response.status, 201, JSON.stringify(body));
  assert.match(body.receipt.id, /^[1-9]\d*$/);
  assert.equal(body.receipt.externalId, input.externalId);
  assert.equal(body.receipt.site, site);
  assert.equal(body.receipt.projection.noIndex, true);
  return body.receipt;
}

test("real Payload draft receipt and default anonymous projections", async () => {
  const input = synthetic();
  const handle = createOnlyHandler(draftRepository);
  const put = await createInput(handle, input);
  const receipt = await assertReceipt(await put(), input);
  const latest = await handle(jsonRequest("GET", pathFor(input.externalId), key()), input.externalId);
  assert.deepEqual((await latest.json()).receipt, receipt);
  assert.equal((await put()).status, 409);
  const versions = await payload.findVersions({ collection: "articles", where: { parent: { equals: Number(receipt.id) } }, overrideAccess: true });
  assert.equal(versions.totalDocs, 1);
  for (const draft of [true, false]) {
    const result = await payload.find({ collection: "articles", draft, overrideAccess: false, where: { id: { equals: Number(receipt.id) } } });
    assert.equal(result.totalDocs, 0);
  }
});

for (const collision of ["external ID", "slug"]) {
  test(`actual PostgreSQL uniqueness with two observed-absent preflights for ${collision}`, async () => {
    const first = synthetic();
    const second = collision === "external ID" ? { ...synthetic(), externalId: first.externalId } : { ...synthetic(), slug: first.slug };
    let verifiedAbsences = 0;
    let release!: () => void;
    const bothReady = new Promise<void>((resolve) => { release = resolve; });
    const handle = createOnlyHandler({
      ...draftRepository,
      async observe(id, slug) {
        const result = await draftRepository.observe(id, slug);
        if (slug && !result.base && !result.latest) {
          if (++verifiedAbsences === 2) release();
          await bothReady;
        }
        return result;
      },
    });
    const [putFirst, putSecond] = await Promise.all([createInput(handle, first), createInput(handle, second)]);
    const results = await Promise.all([putFirst(), putSecond()]);
    assert.equal(verifiedAbsences, 2);
    assert.deepEqual(results.map(({ status }) => status).sort(), [201, 409]);
    const winner = results.findIndex(({ status }) => status === 201);
    const receipt = await assertReceipt(results[winner], winner === 0 ? first : second);
    assert.equal((await results[1 - winner].json()).code, "create_unconfirmed_do_not_retry");
    const versions = await payload.findVersions({ collection: "articles", where: { parent: { equals: Number(receipt.id) } }, overrideAccess: true });
    assert.equal(versions.totalDocs, 1);
  });
}

test("legacy inserts a fresh draft with citation date and refuses edits or published conflicts", async () => {
  const input = synthetic();
  const id = `cce_${randomUUID().replaceAll("-", "")}`;
  const path = `/api/content/v1/drafts/${id}`;
  const handle = legacyHandler(draftRepository);
  const args = ["drafts", id];
  const body = { ...input, externalId: id, mode: "update", sources: [{ ...article.sources[0], accessedAt: "2026-12-28T09:42:36Z" }] };
  const missing = await handle(jsonRequest("GET", path, legacy()), args);
  assert.equal(missing.status, 404);
  const created = await handle(jsonRequest("PUT", path, legacy(), body), args);
  assert.equal(created.status, 200, JSON.stringify(await created.clone().json()));
  assert.equal((await (await handle(jsonRequest("GET", path, legacy()), args)).json()).draft.revision, 1);
  const clashes = await Promise.all([
    handle(jsonRequest("PUT", path, legacy(), body), args),
    handle(jsonRequest("PUT", path, legacy(), { ...body, baseRevision: 2 }), args),
    handle(jsonRequest("PUT", path, legacy(), { ...body, mode: "correction", baseRevision: 1 }), args),
  ]);
  assert.deepEqual(clashes.map(({ status }) => status), [409, 409, 403]);
  assert.equal((await (await handle(jsonRequest("GET", `${path}/publication`, legacy()), [...args, "publication"])).json()).publication.live, false);
});

test("actual authenticated HTTP, private draft isolation and independently matching receipt", async () => {
  const origin = process.env.CRISP_TEST_HTTP_URL;
  assert.equal(origin, "http://127.0.0.1:3097");
  const input = {
    ...synthetic(),
    body: [{ type: "richText", markdown: "## Research\n\nراجع [المصدر](https://example.invalid/reference)." }],
    ...(process.env.CRISP_TEST_SHARED_FIXTURE ? { externalId: process.env.CRISP_TEST_SHARED_FIXTURE } : {}),
  };
  const path = pathFor(input.externalId);
  const submit = (method: string, requestBody?: unknown, digest?: string, secret = key()) => fetch(jsonRequest(method, path, secret, requestBody, digest, origin), { redirect: "error" });
  assert.equal((await submit("GET", undefined, undefined, legacy())).status, 401);
  const secondKey = process.env.CRISP_SITE_B_TEST_KEY;
  if (secondKey) assert.equal((await submit("GET", undefined, undefined, secondKey)).status, 401);
  const preview = await submit("POST", input);
  assert.equal(preview.status, 200);
  const { digest } = (await preview.json()).preview;
  const receipt = await assertReceipt(await submit("PUT", input, digest), input);
  for (const url of [`/blog/${input.slug}`, `/api/articles/${receipt.id}`, `/api/cms/articles/${receipt.id}?draft=true`, `/editorial-preview/articles/${receipt.id}`]) {
    const denied: Response = await fetch(`${origin}${url}`);
    const body = await denied.text();
    assert.equal(denied.status, 404, url);
    assert.ok(!body.includes(input.externalId), url);
  }
  for (const url of ["/blog", "/sitemap.xml", "/llms.txt"]) {
    const page: Response = await fetch(`${origin}${url}`);
    assert.equal(page.status, 200, url);
    assert.ok(!(await page.text()).includes(input.slug), url);
  }
  assert.deepEqual((await (await submit("GET")).json()).receipt, receipt);
  const publish = await fetch(jsonRequest("POST", `/api/content/v1/drafts/${input.externalId}/publish`, process.env.CRISP_CONTENT_PUBLISH_KEY!, { baseRevision: 1, idempotencyKey: "synthetic-held" }, undefined, origin));
  assert.equal(publish.status, 403);
  assert.equal((await publish.json()).code, "automated_publish_disabled");
});

test("acknowledgement loss keeps content readable with origin unconfirmed", async () => {
  const input = synthetic();
  const handle = createOnlyHandler({ ...draftRepository, async create(projection) {
    await draftRepository.create(projection);
    throw new Error("Synthetic lost acknowledgement");
  } });
  const put = await createInput(handle, input);
  const failed = await put();
  assert.equal(failed.status, 409);
  assert.equal((await failed.json()).code, "create_unconfirmed_do_not_retry");
  const read = await handle(jsonRequest("GET", pathFor(input.externalId), key()), input.externalId);
  assert.equal(read.status, 200);
  assert.equal((await read.json()).receipt.externalId, input.externalId);
  const replay = await put();
  assert.equal((await replay.json()).code, "identity_exists_or_held");
  assert.ok(projectDocument(article, article.externalId, site));
  assert.equal(goldenDigest.length, 64);
});

test("public routes and legacy publication state agree on released, noIndex and future content", async () => {
  const origin = process.env.CRISP_TEST_HTTP_URL;
  assert.equal(origin, "http://127.0.0.1:3097");
  const input = synthetic();
  const projection = projectDocument(input, input.externalId, site)!;
  const { site: _site, state: _state, ...data } = projection;
  assert.equal(_site, site);
  assert.equal(_state, "draft");
  async function buildPublished(seed: typeof data, noIndex: boolean, publishedAt = "2026-01-01T00:00:00.000Z") {
    const blockId = () => randomUUID().replaceAll("-", "").slice(0, 24);
    const versionData = {
      ...seed,
      layout: seed.layout.map((block) => ({ ...block, id: blockId() })),
      sources: seed.sources.map((source) => ({ ...source, id: blockId() })),
      _status: "published",
      publishedAt,
      noIndex,
    };
    const row = await payload.db.create({ collection: "articles", data: versionData });
    const now = new Date().toISOString();
    await payload.db.createVersion({
      collectionSlug: "articles", parent: row.id, versionData, autosave: false, createdAt: now, updatedAt: now,
    });
    return row;
  }
  const published = await buildPublished(data, false);
  const privateId = randomUUID();
  const hidden = await buildPublished({ ...data, externalId: `cce-${privateId}`, slug: `hidden-${privateId}` }, true);
  const futureId = randomUUID();
  const futureSlug = `future-${futureId}`;
  const futureExternalId = `cce-${futureId}`;
  const future = await buildPublished({ ...data, externalId: futureExternalId, slug: futureSlug }, false, new Date(Date.now() + 86_400_000).toISOString());
  const handle = createOnlyHandler(draftRepository);
  const attempt = await createInput(handle, input);
  const held = await attempt();
  assert.equal(held.status, 409);
  assert.equal((await held.json()).code, "identity_exists_or_held");
  const read = await fetch(`${origin}/api/articles/${published.id}`);
  assert.equal(read.status, 200);
  assert.equal((await read.json()).slug, input.slug);
  assert.equal((await fetch(`${origin}/api/articles/${hidden.id}`)).status, 404);
  const publicPage = await fetch(`${origin}/blog/${input.slug}`);
  assert.equal(publicPage.status, 200);
  assert.ok((await publicPage.text()).includes(input.title));
  assert.equal((await fetch(`${origin}/blog/hidden-${privateId}`)).status, 404);
  const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
  assert.ok(sitemap.includes(input.slug));
  assert.ok(!sitemap.includes(`hidden-${privateId}`));
  assert.ok(!sitemap.includes(futureSlug));
  assert.equal((await fetch(`${origin}/blog/${futureSlug}`)).status, 404);
  assert.equal((await fetch(`${origin}/api/articles/${future.id}`)).status, 404);
  const publicArticles = await payload.find({ collection: "articles", overrideAccess: false, where: { id: { equals: future.id } } });
  assert.equal(publicArticles.totalDocs, 0);
  for (const [identity, url] of [[input.externalId, `${site}/blog/${input.slug}`], [`cce-${privateId}`, null], [futureExternalId, null]] as const) {
    const publication: Response = await fetch(jsonRequest("GET", `/api/content/v1/drafts/${identity}/publication`, legacy(), undefined, undefined, origin));
    assert.equal(publication.status, 200);
    const body = (await publication.json()).publication;
    assert.equal(body.live, Boolean(url));
    assert.equal(body.canonicalUrl, url);
  }
  const stillPublished = await payload.findByID({ collection: "articles", id: published.id, draft: false });
  assert.equal(stillPublished._status, "published");
  assert.equal(stillPublished.title, input.title);
});

test("a real staff session can preview an isolated draft", async () => {
  const origin = process.env.CRISP_TEST_HTTP_URL;
  assert.equal(origin, "http://127.0.0.1:3097");
  const email = `editor-${randomUUID()}@example.invalid`;
  const password = randomUUID();
  await payload.create({ collection: "editors", data: { email, password, role: "editor" }, overrideAccess: true });
  const input = { ...synthetic(), title: "Staff-only draft preview fixture" };
  const id = await draftRepository.create(projectDocument(input, input.externalId, site)!);
  const login = await fetch(`${origin}/api/cms/editors/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
  assert.equal(login.status, 200);
  const session = login.headers.getSetCookie().map((item) => item.split(";", 1)[0]).join("; ");
  assert.ok(session);
  const preview = await fetch(`${origin}/editorial-preview/articles/${id}`, { headers: { Cookie: session, Origin: origin, "Sec-Fetch-Site": "same-origin" } });
  assert.equal(preview.status, 200);
  assert.match(preview.headers.get("cache-control") ?? "", /no-store/);
  assert.equal(preview.headers.get("x-robots-tag"), "noindex, nofollow");
  const html = await preview.text();
  assert.ok(html.includes(input.title));
  assert.ok(!html.includes("googletagmanager"));
  const admin = await fetch(`${origin}/admin/collections/articles/${id}`, { headers: { Cookie: session, Origin: origin, "Sec-Fetch-Site": "same-origin" } });
  assert.equal(admin.status, 200);
  assert.ok((await admin.text()).includes(input.title));
});
