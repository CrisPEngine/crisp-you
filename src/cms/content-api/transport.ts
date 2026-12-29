import { createHash, timingSafeEqual } from "node:crypto";
import { canonicalOrigin, isolatedCmsTest } from "../settings";

const maxBytes = 512 * 1024;

export function response(body: unknown, status = 200, headers: HeadersInit = {}) {
  const safe = new Headers(headers);
  safe.set("Cache-Control", "no-store");
  safe.set("X-Robots-Tag", "noindex, nofollow");
  return Response.json(body, { status, headers: safe });
}

export function r2Error(status: number, code: string, headers?: HeadersInit) {
  return response({ ok: false, code }, status, headers);
}

function hash(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

export function credentialValid(request: Request, key: string | undefined, aliases: (string | undefined)[]) {
  if (!key || key.trim() !== key || aliases.includes(key)) return false;
  const bearer = /^Bearer ([^\s,]+)$/.exec(request.headers.get("authorization") ?? "")?.[1];
  return Boolean(bearer && timingSafeEqual(hash(bearer), hash(key)));
}

export function trustedSite(request: Request) {
  const site = canonicalOrigin();
  if (!site) return null;
  const url = new URL(request.url);
  if (url.origin === site) return site;
  return isolatedCmsTest() && url.protocol === "http:" && url.port === "3097" && ["127.0.0.1", "localhost"].includes(url.hostname) ? site : null;
}

type JsonResult = { body: unknown } | { status: number; code: string };

export async function jsonBody(request: Pick<Request, "body" | "headers">, byteLimit = maxBytes): Promise<JsonResult> {
  const type = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  const encoding = request.headers.get("content-encoding")?.trim().toLowerCase() ?? "identity";
  if (type !== "application/json" || encoding !== "identity") return { status: 415, code: "json_required" };
  const declared = request.headers.get("content-length");
  if (declared !== null && (!/^\d+$/.test(declared) || Number(declared) > byteLimit)) return { status: 413, code: "body_too_large" };
  const reader = request.body?.getReader();
  if (!reader) return { status: 400, code: "invalid_json" };
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let count = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      count += value.byteLength;
      if (count > byteLimit) {
        void reader.cancel().catch(() => {});
        return { status: 413, code: "body_too_large" };
      }
      text += decoder.decode(value, { stream: true });
    }
    return { body: JSON.parse(text + decoder.decode()) };
  } catch {
    void reader.cancel().catch(() => {});
    return { status: 400, code: "invalid_json" };
  } finally {
    reader.releaseLock();
  }
}

export function perScopeRateLimit() {
  let windowStart = 0;
  let count = 0;
  return () => {
    const now = Date.now();
    if (now - windowStart >= 60_000) {
      windowStart = now;
      count = 0;
    }
    return ++count <= 60;
  };
}
