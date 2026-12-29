import { jsonBody, response } from "../cms/content-api/transport";
import { isHostedPreview } from "../config/deployment";
import { site } from "../config/site";

type DeliveryConfig = { endpoint: URL; token: string };

function deliveryConfig(): DeliveryConfig | null {
  if (isHostedPreview() || process.env.WEBSITE_ACCESS_DELIVERY_ENABLED !== "true") return null;
  const token = process.env.WEBSITE_ACCESS_DELIVERY_TOKEN;
  const address = process.env.WEBSITE_ACCESS_DELIVERY_URL;
  if (!token || !address) return null;
  try {
    const endpoint = new URL(address);
    return endpoint.protocol === "https:" && !endpoint.username && !endpoint.password && !endpoint.hash
      ? { endpoint, token }
      : null;
  } catch {
    return null;
  }
}

export function accessDeliveryEnabled() {
  return Boolean(deliveryConfig());
}

function sameDeliveryOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (process.env.VERCEL_ENV === "production") return origin === site.url;
  const target = new URL(request.url);
  if (origin === target.origin) return true;
  if (!origin) return false;
  try {
    const sender = new URL(origin);
    // Next local dev can normalise 127.0.0.1 to localhost in the request URL.
    const loopback = ["127.0.0.1", "localhost", "[::1]"];
    return sender.origin === origin && sender.protocol === target.protocol && sender.port === target.port
      && loopback.includes(sender.hostname) && loopback.includes(target.hostname);
  } catch {
    return false;
  }
}

export async function submitAccessRequest(request: Request) {
  const delivery = deliveryConfig();
  if (!delivery) return response({ ok: false, code: "delivery_unavailable" }, 503);
  if (!sameDeliveryOrigin(request)) return response({ ok: false, code: "invalid_origin" }, 403);

  const parsed = await jsonBody(request, 8192);
  if ("code" in parsed) return response({ ok: false, code: parsed.code }, parsed.status);
  const body = parsed.body as Record<string, unknown> | null;
  const { requestId, email, workflow } = body ?? {};
  if (!body || Object.keys(body).length !== 3
    || typeof requestId !== "string" || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/.test(requestId)
    || typeof email !== "string" || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
    || typeof workflow !== "string" || workflow.length > 1200) {
    return response({ ok: false, code: "invalid_request" }, 422);
  }

  try {
    const receipt = await fetch(delivery.endpoint, {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(6000),
      headers: { Authorization: `Bearer ${delivery.token}`, "Content-Type": "application/json", "Idempotency-Key": requestId },
      body: JSON.stringify({ requestId, recipient: site.contactEmail, replyTo: email, workflow: workflow.trim() }),
    });
    if (receipt.status === 429) return response({ ok: false, code: "try_later" }, 429);
    if (receipt.status === 202) {
      const result = await jsonBody(receipt, 4096);
      if ("body" in result && result.body && typeof result.body === "object"
        && "requestId" in result.body && result.body.requestId === requestId) {
        return response({ ok: true }, 202);
      }
    }
  } catch {
    // A timeout or lost acknowledgement leaves delivery unconfirmed.
  }
  return response({ ok: false, code: "delivery_unconfirmed" }, 502);
}
