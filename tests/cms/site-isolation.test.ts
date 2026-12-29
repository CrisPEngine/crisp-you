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
    const path = `/api/content/v1/drafts/${article.externalId}/create-only`;
    const handle = createOnlyHandler(draftRepository);
    const get = (site: string, key: string) => handle(new Request(`${site}${path}`, { headers: { Authorization: `Bearer ${key}` } }), article.externalId);
    assert.equal((await get(secondSite, firstKey)).status, 401);
    assert.equal((await get(firstSite, secondKey)).status, 401);
    assert.equal((await get(secondSite, secondKey)).status, 404);
    assert.equal((await payload.count({ collection: "articles" })).totalDocs, 0);
  } finally {
    await payload.db.destroy?.();
  }
});
