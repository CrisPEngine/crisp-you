import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { submitAccessRequest } from "../src/lib/access-request";

const origin = "https://site.example.invalid";
const requestId = "00000000-0000-4000-8000-000000000001";
const fixture = { requestId, email: "editor@example.invalid", workflow: "A synthetic brief." };
const variables = {
  WEBSITE_ACCESS_DELIVERY_ENABLED: "true",
  WEBSITE_ACCESS_DELIVERY_URL: "https://delivery.example.invalid/requests",
  WEBSITE_ACCESS_DELIVERY_TOKEN: "synthetic-delivery-token",
};

beforeEach(() => { Object.assign(process.env, variables); });
afterEach(() => {
  for (const key of Object.keys(variables)) delete process.env[key];
});

function request(data: Record<string, unknown> = fixture, from = origin) {
  return new Request(`${origin}/api/access-request`, {
    method: "POST",
    headers: { Origin: from, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

test("delivery is disabled by default and hosted previews never call the bridge", async (context) => {
  context.mock.method(globalThis, "fetch", () => assert.fail("delivery should not be called"));
  delete process.env.WEBSITE_ACCESS_DELIVERY_ENABLED;
  assert.equal((await submitAccessRequest(request())).status, 503);
  Object.assign(process.env, variables);
  const current = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = "preview";
  try {
    assert.equal((await submitAccessRequest(request())).status, 503);
  } finally {
    if (current === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = current;
  }
});

test("validates origin, fields and request size before sending", async (context) => {
  context.mock.method(globalThis, "fetch", () => assert.fail("invalid requests must not be sent"));
  assert.equal((await submitAccessRequest(request(fixture, "https://other.example.invalid"))).status, 403);
  assert.equal((await submitAccessRequest(new Request("http://localhost:3110/api/access-request", {
    method: "POST", headers: { Origin: "http://127.0.0.1:3111", "Content-Type": "application/json" }, body: JSON.stringify(fixture),
  }))).status, 403);
  assert.equal((await submitAccessRequest(request({ ...fixture, email: "invalid" }))).status, 422);
  assert.equal((await submitAccessRequest(request({ ...fixture, recipient: "extra@example.invalid" }))).status, 422);
  assert.equal((await submitAccessRequest(request({ ...fixture, workflow: "x".repeat(8200) }))).status, 413);
});

test("only an exact acceptance returns 202 while retries reuse the delivery key", async (context) => {
  const receipts = [
    Response.json({ requestId: "different-id" }, { status: 202 }),
    Response.json({ requestId }, { status: 202 }),
    new Response(null, { status: 429 }),
  ];
  const deliver = context.mock.method(globalThis, "fetch", async (url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(String(url), variables.WEBSITE_ACCESS_DELIVERY_URL);
    assert.equal(init?.redirect, "error");
    assert.equal(new Headers(init?.headers).get("Idempotency-Key"), requestId);
    assert.deepEqual(JSON.parse(String(init?.body)), {
      requestId,
      recipient: "enquiries@crispdigital.io",
      replyTo: fixture.email,
      workflow: fixture.workflow,
    });
    return receipts.shift()!;
  });
  assert.equal((await submitAccessRequest(request())).status, 502);
  const accepted = await submitAccessRequest(new Request("http://localhost:3110/api/access-request", {
    method: "POST", headers: { Origin: "http://127.0.0.1:3110", "Content-Type": "application/json" }, body: JSON.stringify(fixture),
  }));
  assert.equal(accepted.status, 202);
  assert.deepEqual(await accepted.json(), { ok: true });
  assert.equal((await submitAccessRequest(request())).status, 429);
  assert.equal(deliver.mock.callCount(), 3);
});

test("production enforces the canonical crisp.you origin", async (context) => {
  context.mock.method(globalThis, "fetch", async () => Response.json({ requestId }, { status: 202 }));
  const previous = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = "production";
  try {
    assert.equal((await submitAccessRequest(request(fixture, "https://preview.crisp.you"))).status, 403);
    assert.equal((await submitAccessRequest(request(fixture, "https://crisp.you"))).status, 202);
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previous;
  }
});
