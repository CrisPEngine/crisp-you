import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, test } from "node:test";
import { submitAccessRequest } from "../src/lib/access-request";
import { accessEmail } from "../src/lib/access-email";
import { validAccessMailbox, validAccessSender } from "../src/lib/access-mailbox";

const origin = "https://site.example.invalid";
const requestId = "00000000-0000-4000-8000-000000000001";
const fixture = { requestId, email: "editor@example.invalid", workflow: "A synthetic brief." };
const variables = {
  WEBSITE_ACCESS_DELIVERY_ENABLED: "true",
  WEBSITE_ACCESS_DELIVERY_URL: "https://api.resend.com/emails",
  WEBSITE_ACCESS_DELIVERY_FROM: "CRISP website <website@sender.example.invalid>",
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

test("delivery is disabled by default and hosted previews stay off unless explicitly trusted", async (context) => {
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
    Response.json({ id: " " }),
    Response.json({ id: "synthetic-message-id" }),
    new Response(null, { status: 429 }),
  ];
  const deliver = context.mock.method(globalThis, "fetch", async (url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(String(url), variables.WEBSITE_ACCESS_DELIVERY_URL);
    assert.equal(init?.redirect, "error");
    assert.equal(new Headers(init?.headers).get("Idempotency-Key"), requestId);
    const sent = JSON.parse(String(init?.body));
    assert.deepEqual(sent.to, ["enquiries@crispdigital.io"]);
    assert.equal(sent.reply_to, fixture.email);
    assert.match(sent.text, /A synthetic brief/);
    return receipts.shift()!;
  });
  assert.equal((await submitAccessRequest(request())).status, 502);
  const accepted = await submitAccessRequest(new Request("http://localhost:3110/api/access-request", {
    method: "POST", headers: { Origin: "http://127.0.0.1:3110", "Content-Type": "application/json" }, body: JSON.stringify(fixture),
  }));
  assert.equal(accepted.status, 202);
  assert.deepEqual(await accepted.json(), { ok: true, requestId });
  assert.equal((await submitAccessRequest(request())).status, 429);
  assert.equal(deliver.mock.callCount(), 3);
});

test("production enforces the canonical crisp.you origin", async (context) => {
  context.mock.method(globalThis, "fetch", async () => Response.json({ id: "synthetic-message-id" }));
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
    assert.deepEqual([sent.from, sent.to, sent.reply_to, sent.subject], ["CRISP website <website@sender.example.invalid>", ["enquiries@crispdigital.io"], fixture.email, "CRISP website enquiry"]);
    assert.match(sent.text, /A synthetic brief\./);
    return receipts.shift()!();
  });
  try {
    delete process.env.WEBSITE_ACCESS_DELIVERY_FROM;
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
    const sent = JSON.parse(String(init?.body));
    assert.equal(sent.subject, "[TEST] CRISP website enquiry");
    assert.equal(sent.reply_to, fixture.email, "preview must not change envelope routing");
    for (const part of [sent.html, sent.text]) {
      assert.match(part, /Preview test/);
      assert.match(part, /Do not reply or treat it as a real enquiry/);
      assert.doesNotMatch(part, /Reply directly/);
      assert.ok(part.includes(requestId));
    }
    return Response.json({ id: "synthetic-message-id" });
  });
  try {
    assert.equal((await submitAccessRequest(request())).status, 503);
    process.env.WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST = "true";
    assert.equal((await submitAccessRequest(request())).status, 503, "no trusted branch, no delivery");
    process.env.VERCEL_GIT_COMMIT_REF = "feature/untrusted";
    assert.equal((await submitAccessRequest(request())).status, 503);
    process.env.VERCEL_GIT_COMMIT_REF = "release/crisp-launch";
    assert.equal((await submitAccessRequest(request())).status, 202);
    assert.equal(deliver.mock.callCount(), 1);
  } finally {
    for (const key of ["WEBSITE_ACCESS_DELIVERY_FROM", "WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST", "VERCEL_ENV", "VERCEL_GIT_COMMIT_REF"]) delete process.env[key];
  }
});

test("filled traps are refused and repeated new requests from one client are slowed", async (context) => {
  const deliver = context.mock.method(globalThis, "fetch", async () => Response.json({ id: "synthetic-message-id" }));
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

test("invalid JSON value shapes return a recoverable field error before delivery", async (context) => {
  context.mock.method(globalThis, "fetch", () => assert.fail("no delivery"));
  for (const data of [null, 5, "hello", true, []]) {
    const result = await submitAccessRequest(new Request(origin, {
      method: "POST", headers: { Origin: origin, "Content-Type": "application/json" }, body: JSON.stringify(data),
    }));
    assert.equal(result.status, 422);
    assert.equal((await result.json()).code, "invalid_request");
  }
});

test("no sender/endpoint combination can deliver anywhere except the exact Resend address", async (context) => {
  context.mock.method(globalThis, "fetch", () => assert.fail("must not leave the application"));
  for (const url of ["https://delivery.example.invalid/requests", "https://api.resend.com/emails?extra=1", "http://api.resend.com/emails", "https://api.resend.com/emails/"]) {
    process.env.WEBSITE_ACCESS_DELIVERY_URL = url;
    for (const sender of ["", "website@sender.example.invalid"]) {
      process.env.WEBSITE_ACCESS_DELIVERY_FROM = sender;
      assert.equal((await submitAccessRequest(request())).status, 503);
    }
  }
});

test("one plain reply mailbox and one configured sender only", async (context) => {
  context.mock.method(globalThis, "fetch", () => assert.fail("never send"));
  for (const email of ["", "Person <me@example.org>", "a,b@example.org", "a..b@example.org", "me@a..example", "me@-one.example", "me@one-.example", "me@example.org\n", "me@example.org,other@example.org", "me@example.org;cc"]) {
    assert.equal(validAccessMailbox(email), false, email);
    assert.equal((await submitAccessRequest(request({ ...fixture, email }))).status, 422);
  }
  for (const email of ["real.person+demo@one.example", "a@xn--mgbh0fb.example"]) assert.equal(validAccessMailbox(email), true);
  assert.equal(validAccessSender("CRISP <website@example.org>"), true);
  assert.equal(validAccessSender("CRISP <website@example.org>, Other <else@example.org>"), false);
});

test("sends one internal branded message, safe HTML and equivalent text; no visitor copy", async (context) => {
  process.env.WEBSITE_ACCESS_DELIVERY_URL = "https://api.resend.com/emails";
  process.env.WEBSITE_ACCESS_DELIVERY_FROM = "website@sender.example.invalid";
  const note = "A&B <Studio>\nOur goal: more project enquiries.";
  const deliver = context.mock.method(globalThis, "fetch", async (_url: RequestInfo | URL, init?: RequestInit) => {
    const sent = JSON.parse(String(init?.body));
    assert.deepEqual(sent.to, ["enquiries@crispdigital.io"]);
    assert.equal(sent.cc, undefined); assert.equal(sent.bcc, undefined);
    assert.equal(sent.reply_to, fixture.email);
    assert.equal(sent.subject, "CRISP website enquiry");
    assert.match(sent.text, /A&B <Studio>\nOur goal/);
    assert.match(sent.html, /A&amp;B &lt;Studio&gt;<br>Our goal/);
    for (const part of [sent.html, sent.text]) {
      assert.ok(part.includes(requestId)); assert.ok(part.includes("not a marketing opt-in"));
    }
    assert.ok(!sent.html.includes("<Studio>"));
    assert.deepEqual(sent.attachments.map(({ filename, content_type, content_id }: { filename: string; content_type: string; content_id: string }) => ({ filename, content_type, content_id })), [{ filename: "crisp-logo.png", content_type: "image/png", content_id: "crisp-brand-logo" }]);
    assert.deepEqual([...sent.html.matchAll(/\bsrc="([^"]+)"/g)].map(match => match[1]), ["cid:crisp-brand-logo"]);
    return Response.json({ id: "synthetic-message-id" });
  });
  try {
    const result = await submitAccessRequest(request({ ...fixture, workflow: note }));
    assert.equal(result.status, 202); assert.deepEqual(await result.json(), { ok: true, requestId });
    assert.equal(deliver.mock.callCount(), 1);
  } finally { delete process.env.WEBSITE_ACCESS_DELIVERY_FROM; }
});

test("a lost Resend acknowledgement is not accepted; retry sends the identical payload and key", async (context) => {
  process.env.WEBSITE_ACCESS_DELIVERY_URL = "https://api.resend.com/emails";
  process.env.WEBSITE_ACCESS_DELIVERY_FROM = "website@sender.example.invalid";
  const attempts: string[] = [];
  context.mock.method(globalThis, "fetch", async (_url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(new Headers(init?.headers).get("Idempotency-Key"), requestId);
    attempts.push(String(init?.body));
    if (attempts.length === 1) throw new Error("simulated acknowledgement loss");
    return Response.json({ id: "synthetic-message-id" });
  });
  try {
    assert.equal((await submitAccessRequest(request())).status, 502);
    assert.equal((await submitAccessRequest(request())).status, 202);
    assert.equal(attempts.length, 2); assert.equal(attempts[0], attempts[1]);
  } finally { delete process.env.WEBSITE_ACCESS_DELIVERY_FROM; }
});


test("email presentation stays self-contained with equivalent text and the same reference", () => {
  const note = "A&B <Studio>\r\nPlease review \"strategy\". https://visitor.example.invalid/";
  const normal = accessEmail({ ...fixture, workflow: note }, false);
  for (const part of [normal.html, normal.text]) {
    assert.match(part, /Reply directly to this email/);
    assert.match(part, /not a marketing opt-in/);
    assert.ok(part.includes(requestId));
    assert.ok(part.includes(fixture.email));
  }
  assert.match(normal.html, /A&amp;B &lt;Studio&gt;<br>Please review &quot;strategy&quot;\./);
  assert.match(normal.text, /A&B <Studio>\r\nPlease review "strategy"\./);
  assert.deepEqual([...normal.html.matchAll(/\bhref="([^"]+)"/g)].map(match => match[1]), ["https://crisp.you/contact"]);
  assert.deepEqual([...normal.html.matchAll(/\bsrc="([^"]+)"/g)].map(match => match[1]), ["cid:crisp-brand-logo"]);
  assert.match(normal.html, /<img src="cid:crisp-brand-logo" width="220" height="78" alt="CRISP"/);
  assert.doesNotMatch(normal.html, /<script\b|<link\b|<svg\b|\bsrcset\s*=|url\(/i);
  assert.equal(normal.attachments.length, 1);
  const logo = normal.attachments[0]!;
  assert.equal(logo.content_id, "crisp-brand-logo");
  assert.equal(logo.content_type, "image/png");
  const bytes = Buffer.from(logo.content, "base64");
  assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(createHash("sha256").update(bytes).digest("hex"), "a75c90b2ddac39f933826fb0cf9c00e5a212f4819e690f4227b051c12a2327e7");
  assert.equal(createHash("sha256").update(readFileSync(new URL("../public/brand/logos/crisp-horizontal-alpine.svg", import.meta.url))).digest("hex"), "cb96f58a5959116693019ce34f33047de247bc018b59c0691a60d73b8ee8b1de");
  const empty = accessEmail({ ...fixture, workflow: "  " }, true);
  assert.match(empty.html, /No note supplied\./);
  assert.match(empty.text, /No note supplied\./);
  assert.match(empty.html, /Do not reply/);
  assert.match(empty.text, /Do not reply/);
  assert.doesNotMatch(empty.html, /Reply directly/);
  assert.doesNotMatch(empty.text, /Reply directly/);
});
