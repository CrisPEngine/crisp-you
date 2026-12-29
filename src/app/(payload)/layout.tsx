import "@payloadcms/next/css";
import type { ServerFunctionClient } from "payload";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import { notFound } from "next/navigation";
import { editorUiEnabled } from "@/cms/settings";
import { importMap } from "./admin/importMap.js";

export const dynamic = "force-dynamic";
export const metadata = { title: "CRISP editorial", robots: { index: false, follow: false } };

const serverFunction: ServerFunctionClient = async (args) => {
  "use server";
  if (!editorUiEnabled()) notFound();
  const { default: config } = await import("@/payload.config");
  return handleServerFunctions({ ...args, config, importMap });
};

export default async function PayloadLayout({ children }: { children: React.ReactNode }) {
  if (!editorUiEnabled()) notFound();
  const { default: config } = await import("@/payload.config");
  return RootLayout({ children, config, importMap, serverFunction });
}
