#!/usr/bin/env node
/**
 * Checks that nothing on the previous website stops working, and that the sitemap and llms files match the pages.
 * npm run verify:routes                                  reads the source
 * BASE_URL=http://localhost:3000 npm run verify:routes   also requests every address from a production build
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { liveArticleDates, liveExtras, liveFiles, liveFragments, livePaths } from "./live-inventory.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(execFileSync(process.execPath, ["--import", "tsx", "scripts/get-routes.ts"], { cwd: root, encoding: "utf8", maxBuffer: 1e7 }));
const { canonicalOrigin, sitemapPaths, articles, legacyArticleAnchors, llms } = registry;

let passed = 0;
const failures = [];
const check = (label, problems) => {
  const list = [problems].flat().filter(Boolean);
  if (list.length) failures.push(`[fail] ${label}: ${list.join(", ")}`);
  else { passed += 1; console.log(`[ok] ${label}`); }
};
const without = (all, some) => all.filter((item) => !some.includes(item));
const repeated = (all) => all.filter((item, index) => all.indexOf(item) !== index);
const pathOf = (url) => { const { pathname } = new URL(url); return pathname === "/" ? "" : pathname; };
/** Every address in a text file that belongs to this site, as exact paths. */
const sitePaths = (text) => [...new Set([...text.matchAll(/https:\/\/[^\s)<]+/g)].map(([url]) => url).filter((url) => new URL(url).origin === canonicalOrigin).map(pathOf))];

check("inventory holds the 30 addresses that were live", livePaths.length !== 30 || repeated(livePaths).length ? `${livePaths.length} entries` : []);
check("every live address is still in the sitemap registry", without(livePaths, sitemapPaths));
check("no address is listed twice", repeated(sitemapPaths));
check("no private or utility address is listed", sitemapPaths.filter((path) => /^\/(login|admin|api|editorial-preview|creative-review|commercial-preview)(\/|$)/.test(path)));
check("every live article keeps its publication date", Object.entries(liveArticleDates).filter(([slug, date]) => articles.find((post) => post.slug === slug)?.publishedAt !== date).map(([slug]) => slug));
for (const { slug, anchors } of articles) {
  const aliases = legacyArticleAnchors[slug] ?? {};
  const old = liveFragments[`/blog/${slug}`] ?? [];
  check(`section links for ${slug}`, [...old.filter((id) => !anchors.includes(aliases[id] ?? id)), ...repeated([...anchors, ...Object.keys(aliases)])]);
}
for (const [file, text] of Object.entries(llms)) {
  const listed = sitePaths(text);
  check(`${file} links to every page`, without(sitemapPaths, listed));
  check(`${file} links to nothing else`, without(listed, sitemapPaths));
}
check("files used by the previous website are kept", liveFiles.filter((file) => /\.(png|jpg)$/.test(file) && !existsSync(join(root, "public", file))));

const base = process.env.BASE_URL?.replace(/\/$/, "");
if (base) {
  console.log(`\nRequesting pages from ${base}`);
  const get = (path) => fetch(`${base}${path || "/"}`, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
  const bodies = new Map();
  await Promise.all([...sitemapPaths, ...liveExtras].map(async (path) => {
    const response = await get(path);
    bodies.set(path, response.status === 200 ? await response.text() : "");
    check(`200 ${path || "/"}`, response.status === 200 ? [] : `HTTP ${response.status} ${response.headers.get("location") ?? ""}`);
  }));
  for (const [path, ids] of Object.entries(liveFragments)) check(`old section links on ${path || "/"}`, ids.filter((id) => !bodies.get(path)?.includes(`id="${id}"`)));
  for (const file of liveFiles) check(`file ${file}`, (await get(file)).status === 200 ? [] : "missing");
  const sitemap = [...(await (await get("/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => pathOf(url));
  check("sitemap.xml matches the registry exactly", [...without(sitemapPaths, sitemap), ...without(sitemap, sitemapPaths), ...repeated(sitemap)]);
  for (const [file, text] of Object.entries(llms)) check(`${file} is served as written`, (await (await get(file)).text()) === text ? [] : "different");
  check("an unknown address is a 404", (await get("/no-such-page")).status === 404 ? [] : "not a 404");
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
