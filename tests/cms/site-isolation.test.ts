import assert from "node:assert/strict";
import { test } from "node:test";
import { article, site as firstSite } from "./fixture";
import { createOnlyHandler } from "../../src/cms/content-api/create-only";
import { draftRepository } from "../../src/cms/content-api/repository";
import { getWebsitePayload } from "../../src/cms/payload";
import { canonicalOrigin, isolatedCmsTest } from "../../src/cms/settings";

const secondSite = "https://second-sandbox.example.invalid";

test("separate database, origin and credentials for synthetic destination B", async () => {
  assert.ok(isolatedCmsTest());
  assert.equal(canonicalOrigin(), secondSite);
  assert.equal(new URL(process.env.WEBSITE_DATABASE_URL!).pathname, "/crisp_website_synthetic_b");
  const firstKey = process.env.CRISP_SITE_A_TEST_KEY!;
  const secondKey = process.env.CRISP_CREATE_ONLY_DRAFT_KEY!;
  assert.ok(firstKey && secondKey && firstKey !== secondKey);
  const payload = await getWebsitePayload();
  try {
    const externalId = process.env.CRISP_TEST_SHARED_FIXTURE ?? article.externalId;
    const path = `/api/content/v1/drafts/${externalId}/create-only`;
    const handle = createOnlyHandler(draftRepository);
    const get = (site: string, key: string) => handle(new Request(`${site}${path}`, { headers: { Authorization: `Bearer ${key}` } }), externalId);
    assert.equal((await get(secondSite, firstKey)).status, 401);
    assert.equal((await get(firstSite, secondKey)).status, 401);
    assert.equal((await get(secondSite, secondKey)).status, 404);
    assert.equal((await payload.count({ collection: "articles" })).totalDocs, 0);
    const origin = process.env.CRISP_TEST_HTTP_URL;
    if (origin) {
      assert.equal(origin, "http://127.0.0.1:3097");
      const fixture = { ...article, externalId, title: "Destination B independent draft" };
      const submit = (method: string, key: string, digest?: string) => fetch(`${origin}${path}`, {
        method, redirect: "error", headers: {
          Authorization: `Bearer ${key}`, "Content-Type": "application/json",
          ...(digest ? { "If-None-Match": "*", "X-CRISP-Approved-Digest": digest } : {}),
        }, body: method === "GET" ? undefined : JSON.stringify(fixture),
      });
      assert.equal((await submit("GET", firstKey)).status, 401);
      assert.equal((await submit("GET", secondKey)).status, 404);
      const preview = await submit("POST", secondKey);
      assert.equal(preview.status, 200);
      const { digest } = (await preview.json()).preview;
      const created = await submit("PUT", secondKey, digest);
      assert.equal(created.status, 201);
      const { receipt } = await created.json();
      assert.equal(receipt.site, secondSite);
      assert.equal(receipt.externalId, externalId);
      assert.equal(receipt.projection.title, fixture.title);
      assert.deepEqual((await (await submit("GET", secondKey)).json()).receipt, receipt);
      assert.equal((await payload.count({ collection: "articles" })).totalDocs, 1);
    }
  } finally {
    await payload.db.destroy?.();
  }
});
