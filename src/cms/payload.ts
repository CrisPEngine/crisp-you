import { getPayload as initializePayload } from "payload";
import { cmsEnabled } from "./settings";

export async function getWebsitePayload() {
  if (!cmsEnabled()) throw new Error("Website CMS is disabled.");
  const { default: config } = await import("../payload.config");
  return initializePayload({ config });
}
