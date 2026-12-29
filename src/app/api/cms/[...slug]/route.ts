import { REST_GET, REST_POST, REST_PATCH } from "@payloadcms/next/routes";
import { getWebsitePayload } from "@/cms/payload";
import { editorUiEnabled } from "@/cms/settings";
import { response } from "@/cms/content-api/transport";

async function route(request: Request, context: { params: Promise<{ slug: string[] }> }) {
  if (!editorUiEnabled()) return response({ error: "Not found" }, 404);
  const [collection, action] = (await context.params).slug;
  if (collection === "editors" && ["first-register", "register-first-user", "create-first-user"].includes(action)) return response({ error: "Not found" }, 404);
  const payload = await getWebsitePayload();
  const isSessionEndpoint = collection === "editors" && ["login", "logout", "me", "refresh-token"].includes(action);
  if (!isSessionEndpoint) {
    const { user } = await payload.auth({ headers: request.headers });
    if (user?.collection !== "editors") return response({ error: "Not found" }, 404);
  }
  const { default: config } = await import("@/payload.config");
  const handlers = { GET: REST_GET, POST: REST_POST, PATCH: REST_PATCH };
  const result = await handlers[request.method as keyof typeof handlers](config)(request, context);
  const headers = new Headers(result.headers);
  headers.set("Cache-Control", "private, no-store");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(result.body, { status: result.status, headers });
}

export { route as GET, route as POST, route as PATCH };
