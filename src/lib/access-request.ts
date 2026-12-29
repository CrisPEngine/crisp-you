import { jsonBody, response } from "../cms/content-api/transport";
import { isHostedPreview } from "../config/deployment";
import { site } from "../config/site";

type DeliveryConfig = { endpoint: URL; token: string; from: string | null; test: boolean };
type AccessRequest = { requestId: string; email: string; workflow: string };

/** The transactional provider the CRISP application already uses. Any other URL is an HTTPS relay. */
const RESEND = "https://api.resend.com/emails";

/**
 * Hosted previews never deliver unless the owner sets the separate preview flag for an
 * authorised test. Those messages are marked as tests in the subject.
 */
function deliveryConfig(): DeliveryConfig | null {
  if (process.env.WEBSITE_ACCESS_DELIVERY_ENABLED !== "true") return null;
  const test = isHostedPreview();
  if (test && process.env.WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST !== "true") return null;
  const token = process.env.WEBSITE_ACCESS_DELIVERY_TOKEN;
  const address = process.env.WEBSITE_ACCESS_DELIVERY_URL;
  if (!token || !address) return null;
  try {
    const endpoint = new URL(address);
    if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password || endpoint.hash) return null;
    const sender = process.env.WEBSITE_ACCESS_DELIVERY_FROM?.trim() || null;
    // The provider needs a verified sender. Without one the form stays off instead of failing for visitors.
    if (endpoint.href === RESEND && !(sender && /^[^\r\n]*[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>?$/.test(sender))) return null;
    return { endpoint, token, from: endpoint.href === RESEND ? sender : null, test };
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

const WINDOW = 10 * 60_000;
const LIMIT = 5;
const recent = new Map<string, { id: string; at: number }[]>();

/**
 * Slows repeated requests from one address within a running instance. A retry of the same
 * request doesn't count again. Addresses are held in memory for ten minutes and never logged.
 */
function overLimit(request: Request, requestId: string) {
  const client = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (!client) return false;
  const now = Date.now();
  for (const [key, seen] of recent) if (seen.every(({ at }) => now - at > WINDOW)) recent.delete(key);
  const seen = (recent.get(client) ?? []).filter(({ at }) => now - at <= WINDOW);
  if (seen.some(({ id }) => id === requestId)) return false;
  if (seen.length >= LIMIT) return true;
  recent.set(client, [...seen, { id: requestId, at: now }]);
  return false;
}

function deliveryBody({ from, test }: DeliveryConfig, { requestId, email, workflow }: AccessRequest) {
  const note = workflow.trim();
  if (!from) return { requestId, recipient: site.contactEmail, replyTo: email, workflow: note };
  return {
    from, to: [site.contactEmail], reply_to: email,
    subject: `${test ? "[TEST] " : ""}CRISP pilot request`,
    text: [`Reply to: ${email}`, "", note || "No note was added.", "", `Request ${requestId}, sent from the form on ${site.url}/contact`].join("\n"),
  };
}

/** Success needs a receipt: the relay's 202 with the same id, or the provider's 200 with a message id. */
async function confirmed(receipt: Response, config: DeliveryConfig, requestId: string) {
  if (receipt.status !== (config.from ? 200 : 202)) return false;
  const result = await jsonBody(receipt, 4096);
  if (!("body" in result) || !result.body || typeof result.body !== "object") return false;
  if (config.from) return "id" in result.body && typeof result.body.id === "string" && result.body.id.length > 0;
  return "requestId" in result.body && result.body.requestId === requestId;
}

export async function submitAccessRequest(request: Request) {
  const delivery = deliveryConfig();
  if (!delivery) return response({ ok: false, code: "delivery_unavailable" }, 503);
  if (!sameDeliveryOrigin(request)) return response({ ok: false, code: "invalid_origin" }, 403);

  const parsed = await jsonBody(request, 8192);
  if ("code" in parsed) return response({ ok: false, code: parsed.code }, parsed.status);
  const body = parsed.body as Record<string, unknown> | null;
  const { requestId, email, workflow, website } = body ?? {};
  if (!body || Object.keys(body).length !== ("website" in body ? 4 : 3)
    || (website !== undefined && typeof website !== "string")
    || typeof requestId !== "string" || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/.test(requestId)
    || typeof email !== "string" || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
    || typeof workflow !== "string" || workflow.length > 1200) {
    return response({ ok: false, code: "invalid_request" }, 422);
  }

  // A hidden field people can't see. Say plainly that nothing was sent, in case it was filled by mistake.
  if (website) return response({ ok: false, code: "invalid_request" }, 422);
  if (overLimit(request, requestId)) return response({ ok: false, code: "try_later" }, 429);

  try {
    const receipt = await fetch(delivery.endpoint, {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(6000),
      headers: { Authorization: `Bearer ${delivery.token}`, "Content-Type": "application/json", "Idempotency-Key": requestId },
      body: JSON.stringify(deliveryBody(delivery, { requestId, email, workflow })),
    });
    if (receipt.status === 429) return response({ ok: false, code: "try_later" }, 429);
    if (await confirmed(receipt, delivery, requestId)) return response({ ok: true }, 202);
  } catch {
    // A timeout or lost acknowledgement leaves delivery unconfirmed.
  }
  return response({ ok: false, code: "delivery_unconfirmed" }, 502);
}
