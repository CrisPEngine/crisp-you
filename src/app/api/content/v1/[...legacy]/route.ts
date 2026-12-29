import { handleLegacy } from "@/cms/content-api/legacy";

async function route(request: Request, { params }: { params: Promise<{ legacy: string[] }> }) {
  return handleLegacy(request, (await params).legacy);
}

export { route as GET, route as PUT, route as POST, route as PATCH };
