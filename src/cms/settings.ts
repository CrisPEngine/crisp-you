import { isHostedPreview } from "../config/deployment";

export function cmsEnabled() {
  return !isHostedPreview() && process.env.WEBSITE_CMS_ENABLED === "true";
}

export function canonicalOrigin() {
  const configured = process.env.WEBSITE_CMS_ORIGIN;
  if (!configured) return null;
  try {
    const url = new URL(configured);
    return url.protocol === "https:" && url.origin === configured ? url.origin : null;
  } catch {
    return null;
  }
}

export function isolatedCmsTest() {
  if (process.env.WEBSITE_CMS_ISOLATED_TEST !== "true" || process.env.VERCEL || process.env.NODE_ENV === "production") return false;
  try {
    const database = new URL(process.env.WEBSITE_DATABASE_URL ?? "");
    return ["localhost", "127.0.0.1", "[::1]"].includes(database.hostname) && /^\/crisp_website_synthetic(?:_[a-z0-9]+)?$/.test(database.pathname);
  } catch {
    return false;
  }
}

export function editorUiEnabled() {
  return cmsEnabled() && process.env.WEBSITE_CMS_ADMIN_ENABLED === "true";
}
