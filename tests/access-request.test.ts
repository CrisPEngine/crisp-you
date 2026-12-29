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

test("the application's own email provider needs a verified sender and a message id", async (context) => {
  process.env.WEBSITE_ACCESS_DELIVERY_URL = "https://api.resend.com/emails";
  const receipts = [
    () => Response.json({ name: "validation_error" }, { status: 403 }),
    () => Response.json({}, { status: 200 }),
    () => Response.json({ id: "synthetic-message-id" }, { status: 200 }),
  ];
  const deliver = context.mock.method(globalThis, "fetch", async (_url: RequestInfo | URL, init?: RequestInit) => {
    const sent = JSON.parse(String(init?.body));
    assert.equal(new Headers(init?.headers).get("Idempotency-Key"), requestId);
    assert.deepEqual([sent.from, sent.to, sent.reply_to, sent.subject], ["CRISP website <website@sender.example.invalid>", ["enquiries@crispdigital.io"], fixture.email, "CRISP pilot request"]);
    assert.match(sent.text, /A synthetic brief\./);
    return receipts.shift()!();
  });
  try {
    assert.equal((await submitAccessRequest(request())).status, 503, "no sender, no form");
    process.env.WEBSITE_ACCESS_DELIVERY_FROM = "CRISP website <website@sender.example.invalid>";
    assert.equal((await submitAccessRequest(request())).status, 502);
    assert.equal((await submitAccessRequest(request())).status, 502);
    assert.equal((await submitAccessRequest(request())).status, 202);
    assert.equal(deliver.mock.callCount(), 3);
  } finally { delete process.env.WEBSITE_ACCESS_DELIVERY_FROM; }
});

test("a hosted preview delivers only with its own flag, and marks the message as a test", async (context) => {
  Object.assign(process.env, { WEBSITE_ACCESS_DELIVERY_URL: "https://api.resend.com/emails", WEBSITE_ACCESS_DELIVERY_FROM: "website@sender.example.invalid", VERCEL_ENV: "preview" });
  const deliver = context.mock.method(globalThis, "fetch", async (_url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(JSON.parse(String(init?.body)).subject, "[TEST] CRISP pilot request");
    return Response.json({ id: "synthetic-message-id" });
  });
  try {
    assert.equal((await submitAccessRequest(request())).status, 503);
    process.env.WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST = "true";
    assert.equal((await submitAccessRequest(request())).status, 202);
    assert.equal(deliver.mock.callCount(), 1);
  } finally {
    for (const key of ["WEBSITE_ACCESS_DELIVERY_FROM", "WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST", "VERCEL_ENV"]) delete process.env[key];
  }
});

test("filled traps are refused and repeated new requests from one client are slowed", async (context) => {
  const deliver = context.mock.method(globalThis, "fetch", async (_url: RequestInfo | URL, init?: RequestInit) =>
    Response.json({ requestId: JSON.parse(String(init?.body)).requestId }, { status: 202 }));
  assert.equal((await submitAccessRequest(request({ ...fixture, website: "https://spam.example.invalid" }))).status, 422);
  assert.equal(deliver.mock.callCount(), 0);
  const from = (n: number) => {
    const sent = request({ ...fixture, requestId: `00000000-0000-4000-8000-00000000010${n}` });
    sent.headers.set("x-real-ip", "192.0.2.10");
    return submitAccessRequest(sent);
  };
  for (let n = 0; n < 5; n++) assert.equal((await from(n)).status, 202);
  assert.equal((await from(6)).status, 429);
  assert.equal((await from(2)).status, 202, "a retry of an earlier request is not a new one");
});
