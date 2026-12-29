import { handleCreateOnly } from "@/cms/content-api/create-only";

async function route(request: Request, { params }: { params: Promise<{ externalId: string }> }) {
  return handleCreateOnly(request, (await params).externalId);
}

export { route as GET, route as PUT, route as POST };
