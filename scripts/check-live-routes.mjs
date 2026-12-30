#!/usr/bin/env node
/**
 * Fetches all expected public URLs and reports HTTP status codes.
 * Run: BASE_URL=https://crisp-you.vercel.app npm run check:live-routes
 */

import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const SEO_STATIC = ["/sitemap.xml", "/robots.txt", "/llms.txt", "/llms-full.txt"];

function loadRouteRegistry() {
  try {
    const output = execFileSync(process.execPath, ["--import", "tsx", "scripts/get-routes.ts"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return JSON.parse(output);
  } catch (err) {
    console.error("Could not load routes from scripts/get-routes.ts:", err.message);
    process.exit(1);
  }
}

const baseUrl = process.env.BASE_URL?.replace(/\/$/, "");

if (!baseUrl) {
  console.error("BASE_URL is required. Example:");
  console.error("  BASE_URL=https://crisp-you.vercel.app npm run check:live-routes");
  process.exit(1);
}

const { sitemapPaths, canonicalOrigin } = loadRouteRegistry();
const strict = process.argv.includes("--strict");
const paths = [...sitemapPaths, ...(strict ? ["/login"] : []), ...SEO_STATIC];
let failures = 0;

function checkStrictBody(path, body) {
  if (path === "/sitemap.xml") {
    const entries = new Set([...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((entry) => new URL(entry[1]).href));
    const missing = sitemapPaths.filter((pagePath) => !entries.has(new URL(pagePath || "/", canonicalOrigin).href));
    if (missing.length) return `Missing sitemap paths ${missing.join(", ")}`;
    for (const entry of entries) {
      const url = new URL(entry);
      if (url.origin !== canonicalOrigin || /^\/(?:login|admin|api|editorial-preview|creative-review)(?:\/|$)/.test(url.pathname)) {
        return `Unexpected sitemap entry ${entry}`;
      }
    }
  }
  if (SEO_STATIC.includes(path)) return;
  const canonical = body.match(/<link\b(?=[^>]*\brel="canonical")(?=[^>]*\bhref="([^" ]+)")[^>]*>/)?.[1];
  if (!canonical || new URL(canonical).href !== new URL(path || "/", canonicalOrigin).href) return "Missing or changed canonical URL";
}

console.log(`Checking ${paths.length} URLs at ${baseUrl}\n`);

for (const path of paths) {
  const url = `${baseUrl}${path}`;
  try {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
    const status = res.status;
    const acceptable = strict ? status === 200 : status >= 200 && status < 400;
    const issue = acceptable && strict ? checkStrictBody(path, await res.text()) : undefined;
    const passed = acceptable && !issue;
    console.log(`${passed ? "ok  " : "FAIL"} ${status} ${path || "/"}${issue ? ` ${issue}` : ""}`);
    if (!passed) failures += 1;
  } catch (err) {
    console.log(`FAIL fetch ${path}: ${err.message}`);
    failures += 1;
  }
}

console.log(`\nSummary: ${paths.length - failures}/${paths.length} OK`);

if (failures) {
  console.error("\nSome routes returned unexpected status codes or failed to fetch.");
  process.exit(1);
}

process.exit(0);
