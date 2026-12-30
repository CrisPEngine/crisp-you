import { RootPage } from "@payloadcms/next/views";
import { notFound } from "next/navigation";
import { editorUiEnabled } from "@/cms/settings";
import { getWebsitePayload } from "@/cms/payload";
import { importMap } from "../importMap.js";

type Props = { params: Promise<{ segments: string[] }>; searchParams: Promise<Record<string, string | string[]>> };

export default async function AdminPage({ params, searchParams }: Props) {
  if (!editorUiEnabled()) notFound();
  if ((await params).segments?.[0] === "create-first-user") notFound();
  const payload = await getWebsitePayload();
  const { totalDocs } = await payload.count({ collection: "editors", overrideAccess: true });
  if (!totalDocs) notFound();
  const { default: config } = await import("@/payload.config");
  return RootPage({ config, params, searchParams, importMap });
}
